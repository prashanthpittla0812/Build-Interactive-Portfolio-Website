from fastapi import APIRouter, Depends
from fastapi.responses import StreamingResponse
from sqlalchemy.orm import Session
import json
import uuid

from app.models.chat import ChatRequest
from app.services.llm_service import llm_service
from app.db.session import get_db
from app.db.models import Session as DbSession, Message, SessionTypeEnum, MessageRoleEnum

router = APIRouter()

@router.post("")
async def chat_endpoint(request: ChatRequest, db: Session = Depends(get_db)):
    # 1. Ensure DB session exists
    session_id = request.session_id
    db_session = None
    
    if session_id:
        db_session = db.query(DbSession).filter(DbSession.id == session_id).first()
        if not db_session:
            db_session = DbSession(id=session_id, type=SessionTypeEnum.CHAT)
            db.add(db_session)
            db.commit()
            db.refresh(db_session)

    # Save user's latest message
    if db_session and request.messages:
        last_msg = request.messages[-1]
        if last_msg.role == "user":
            user_msg = Message(session_id=db_session.id, role=MessageRoleEnum.USER, content=last_msg.content)
            db.add(user_msg)
            db.commit()

    async def event_generator():
        ai_response_content = ""
        async for chunk in llm_service.stream_chat(request.messages):
            # Attempt to parse chunk to accumulate content
            try:
                data = json.loads(chunk)
                if "content" in data:
                    ai_response_content += data["content"]
            except Exception:
                pass
            yield f"data: {chunk}\n\n"
        
        # Stream finished, save AI response to db
        if db_session and ai_response_content:
            ai_msg = Message(session_id=db_session.id, role=MessageRoleEnum.AI, content=ai_response_content)
            db.add(ai_msg)
            db.commit()

        yield "data: [DONE]\n\n"

    return StreamingResponse(
        event_generator(),
        media_type="text/event-stream"
    )
