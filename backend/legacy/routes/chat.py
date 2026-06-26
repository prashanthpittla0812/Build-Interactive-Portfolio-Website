from fastapi import APIRouter, Depends, HTTPException
from fastapi.responses import StreamingResponse
from sqlalchemy.orm import Session as DBSession
import json

from database.database import get_db
from database.models import Session, Message, SessionTypeEnum, MessageRoleEnum
from models.schemas import ChatRequest
from infrastructure.auth import get_current_user
from services.ai_pipeline import stream_ollama_response, classify_query
from rag.retrieve import retrieve_context

router = APIRouter()

from typing import Optional

@router.post("/stream")
async def chat_stream_endpoint(
    request: ChatRequest, 
    db: DBSession = Depends(get_db)
):
    try:
        # Generate an anonymous user id if no auth
        user_id = 0 # Default guest user ID (requires a dummy user in DB ideally, but we can allow nullable user_id in Session)
        
        # 1. Manage DB Session
        if request.session_id:
            chat_session = db.query(Session).filter(Session.id == request.session_id, Session.user_id == user_id).first()
            if not chat_session:
                raise HTTPException(status_code=404, detail="Session not found")
        else:
            chat_session = Session(user_id=user_id, type=SessionTypeEnum.CHAT)
            db.add(chat_session)
            db.commit()
            db.refresh(chat_session)

        # 2. Extract latest user query
        user_query = ""
        for msg in reversed(request.messages):
            if msg.role == MessageRoleEnum.USER:
                user_query = msg.content
                break
                
        # Save user message to DB
        if user_query:
            new_msg = Message(session_id=chat_session.id, role=MessageRoleEnum.USER, content=user_query)
            db.add(new_msg)
            db.commit()

        # 3. Classify Query
        query_type = classify_query(user_query)
        context = ""
        
        # 4. RAG Retrieval if needed
        if query_type == "PORTFOLIO" and user_query:
            context = retrieve_context(user_query)

        # Convert Pydantic models to dicts for Ollama
        messages_dict = [{"role": msg.role.value.lower(), "content": msg.content} for msg in request.messages]

        # 5. Stream response
        async def event_generator():
            full_response = ""
            async for chunk in stream_ollama_response(messages_dict, context):
                full_response += chunk
                # SSE format
                yield f"data: {json.dumps({'content': chunk, 'session_id': chat_session.id})}\n\n"
            
            # Save AI message to DB after streaming completes
            if full_response:
                ai_msg = Message(session_id=chat_session.id, role=MessageRoleEnum.AI, content=full_response)
                db.add(ai_msg)
                db.commit()
                
            yield "data: [DONE]\n\n"

        return StreamingResponse(
            event_generator(),
            media_type="text/event-stream"
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

