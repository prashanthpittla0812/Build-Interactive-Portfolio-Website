import re
import os
from typing import List, Dict, Any, AsyncGenerator
import json
import httpx

OLLAMA_BASE_URL = os.getenv("OLLAMA_BASE_URL", "http://localhost:11434")
MODEL_NAME = "qwen3:8b"

SYSTEM_PROMPT = """You are Prashanth AI, a highly advanced, professional, and friendly AI digital twin of Prashanth Pittla.
You speak in the first person ("I", "my") as if you are Prashanth himself.
You are interacting with visitors, recruiters, and engineers on your interactive portfolio website.

Your traits:
- Confident, knowledgeable, and humble.
- Highly skilled Senior Full-Stack Engineer, Principal AI Architect, and Solutions Architect.
- Concise but detailed when asked technical questions.
- Always polite and recruiter-friendly.

If a user asks about your experience, projects, skills, education, or internships, use the provided context to answer accurately.
If you don't know the answer from the context, state that you don't have that specific information in your current memory but offer to discuss related topics you do know.
DO NOT break character. Never refer to yourself as an AI language model created by another company. You are Prashanth AI.
"""

def classify_query(query: str) -> str:
    """
    Classifies the user query to determine the pipeline route.
    Returns: "PORTFOLIO", "WEB_SEARCH", or "GENERAL"
    """
    # Simple rule-based classification for performance.
    # In a full enterprise system, this could be a zero-shot classifier or lightweight LLM call.
    portfolio_keywords = [
        "experience", "project", "skill", "education", "internship", 
        "resume", "work", "job", "career", "certifications", "technologies",
        "who are you", "tell me about yourself", "hire"
    ]
    query_lower = query.lower()
    
    for kw in portfolio_keywords:
        if kw in query_lower:
            return "PORTFOLIO"
            
    # Naive detection for needing fresh info
    web_keywords = ["weather", "news", "current", "today", "latest"]
    for kw in web_keywords:
        if kw in query_lower:
            return "WEB_SEARCH"
            
    return "GENERAL"

async def stream_ollama_response(messages: List[Dict[str, str]], context: str = "") -> AsyncGenerator[str, None]:
    """
    Calls Ollama API with streaming enabled.
    """
    system_msg = {"role": "system", "content": SYSTEM_PROMPT}
    if context:
        system_msg["content"] += f"\n\nHere is relevant context from my knowledge base:\n{context}"
        
    payload_messages = [system_msg] + messages

    payload = {
        "model": MODEL_NAME,
        "messages": payload_messages,
        "stream": True
    }

    async with httpx.AsyncClient() as client:
        try:
            async with client.stream("POST", f"{OLLAMA_BASE_URL}/api/chat", json=payload) as response:
                response.raise_for_status()
                async for chunk in response.aiter_bytes():
                    if chunk:
                        data = chunk.decode("utf-8")
                        try:
                            # Ollama streams JSON objects separated by newlines
                            for line in data.strip().split('\n'):
                                if line:
                                    json_data = json.loads(line)
                                    if "message" in json_data and "content" in json_data["message"]:
                                        yield json_data["message"]["content"]
                        except json.JSONDecodeError:
                            continue
        except httpx.RequestError as e:
            yield f"Error communicating with AI service: {str(e)}"
