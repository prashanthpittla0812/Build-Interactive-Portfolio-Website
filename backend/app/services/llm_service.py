import json
import httpx
from typing import AsyncGenerator, List, Dict, Any
from app.core.config import settings
from app.models.chat import Message

class LLMService:
    def __init__(self):
        self.base_url = settings.OLLAMA_BASE_URL
        self.model = settings.OLLAMA_MODEL

    async def stream_chat(self, messages: List[Message]) -> AsyncGenerator[str, None]:
        url = f"{self.base_url}/api/chat"
        
        # Convert Pydantic models to dicts
        formatted_messages = [{"role": msg.role, "content": msg.content} for msg in messages]
        
        # Add system prompt for recruiter persona
        system_prompt = {
            "role": "system", 
            "content": "You are PRASHANTH AI, a professional digital twin of Prashanth Pittla. "
                       "You are a recruiter-friendly AI assistant. Be concise, professional, and helpful."
        }
        
        if not formatted_messages or formatted_messages[0]["role"] != "system":
            formatted_messages.insert(0, system_prompt)
            
        payload = {
            "model": self.model,
            "messages": formatted_messages,
            "stream": True
        }
        
        async with httpx.AsyncClient() as client:
            try:
                async with client.stream("POST", url, json=payload, timeout=60.0) as response:
                    if response.status_code != 200:
                        yield json.dumps({"error": f"Ollama API returned {response.status_code}"})
                        return
                        
                    async for chunk in response.aiter_bytes():
                        if chunk:
                            try:
                                data = json.loads(chunk.decode("utf-8"))
                                if "message" in data and "content" in data["message"]:
                                    yield json.dumps({"content": data["message"]["content"]})
                            except json.JSONDecodeError:
                                pass
            except Exception as e:
                yield json.dumps({"error": str(e)})

llm_service = LLMService()
