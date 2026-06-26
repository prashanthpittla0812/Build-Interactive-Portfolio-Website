from fastapi import APIRouter
from fastapi.responses import StreamingResponse
from app.models.chat import ChatRequest
from app.services.llm_service import llm_service

router = APIRouter()

@router.post("")
async def chat_endpoint(request: ChatRequest):
    async def event_generator():
        async for chunk in llm_service.stream_chat(request.messages):
            yield f"data: {chunk}\n\n"
        yield "data: [DONE]\n\n"

    return StreamingResponse(
        event_generator(),
        media_type="text/event-stream"
    )
