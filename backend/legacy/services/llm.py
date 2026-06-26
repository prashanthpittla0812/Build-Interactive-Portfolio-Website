import os
from typing import List, AsyncGenerator
import ollama
from dotenv import load_dotenv

load_dotenv()

OLLAMA_HOST = os.getenv("OLLAMA_HOST", "http://localhost:11434")
OLLAMA_MODEL = os.getenv("OLLAMA_MODEL", "qwen3:8b")

client = ollama.AsyncClient(host=OLLAMA_HOST)

def get_system_prompt() -> str:
    prompt_path = os.path.join(os.path.dirname(__file__), '..', 'prompts', 'system_prompt.txt')
    try:
        with open(prompt_path, "r", encoding="utf-8") as f:
            return f.read()
    except Exception as e:
        print(f"Error reading system prompt: {e}")
        return "You are a helpful assistant."

async def generate_chat_response_stream(messages: List[dict], context: str) -> AsyncGenerator[str, None]:
    """
    Generates a streaming response from Ollama.
    """
    system_prompt = get_system_prompt()
    
    if context:
        system_prompt += f"\n\nContext to use:\n{context}"
        
    formatted_messages = [{"role": "system", "content": system_prompt}] + messages
    
    try:
        # Request stream from ollama
        response_stream = await client.chat(
            model=OLLAMA_MODEL,
            messages=formatted_messages,
            stream=True
        )
        
        async for chunk in response_stream:
            if 'message' in chunk and 'content' in chunk['message']:
                yield chunk['message']['content']
    except Exception as e:
        yield f"Error communicating with LLM: {str(e)}"
