# Prashanth AI Portfolio Assistant

This project extends the interactive portfolio with a local AI assistant named "Prashanth AI". The backend is powered by FastAPI, ChromaDB for RAG (Retrieval-Augmented Generation), and Ollama using the `qwen3:8b` model.

## Prerequisites

1.  **Node.js & pnpm**: For running the React frontend.
2.  **Python 3.9+**: For running the FastAPI backend.
3.  **Ollama**: Must be installed and running locally.
    *   Pull the model: `ollama run qwen3:8b` (ensure it stays running in the background).

## Project Structure

*   `src/`: Contains the React + Vite frontend.
*   `backend/`: Contains the FastAPI python backend.
    *   `data/`: Markdown files containing portfolio knowledge.
    *   `rag/`: Scripts for ingesting data into ChromaDB and retrieving it.
    *   `services/`: LLM integration using Ollama.

## Setup Instructions

### 1. Backend Setup

Open a new terminal and navigate to the `backend` directory:

```bash
cd backend
python -m venv venv
# Windows
.\venv\Scripts\activate
# Mac/Linux
source venv/bin/activate

pip install -r requirements.txt
```

Copy the environment variables template:
```bash
cp .env.example .env
```

### 2. Ingest Data for RAG

Before starting the server, populate the ChromaDB vector database with the portfolio knowledge:

```bash
python rag/ingest.py
```
*Note: This will download the embedding model `BAAI/bge-small-en-v1.5` the first time it runs.*

### 3. Start the Backend Server

```bash
uvicorn app:app --reload --host 0.0.0.0 --port 8000
```
The backend will be available at `http://localhost:8000`.

### 4. Start the Frontend

Open another terminal in the root directory and navigate to the frontend folder:

```bash
cd frontend
npm install
npm run dev
```

The React frontend will be available at `http://localhost:5173`. 
Open it, click "Talk To Prashanth AI", and start chatting!

## Features
- **RAG System**: Injects personal portfolio details into the LLM context.
- **Streaming Response**: Progressive UI updates with typing animations.
- **Voice Placeholders**: Backend ready for Text-to-Speech and Speech-to-Text integration.