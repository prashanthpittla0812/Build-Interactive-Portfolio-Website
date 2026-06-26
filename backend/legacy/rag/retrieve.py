import os
from chromadb import PersistentClient
from sentence_transformers import SentenceTransformer

# Initialize DB connection and model
CHROMA_DB_PATH = os.getenv("CHROMA_DB_PATH", "./chroma_db")
client = PersistentClient(path=CHROMA_DB_PATH)
model = SentenceTransformer("BAAI/bge-small-en-v1.5")
collection = client.get_or_create_collection(name="portfolio")

def retrieve_context(query: str, n_results: int = 3) -> str:
    """
    Retrieves the most relevant context from Chroma DB for a given query.
    """
    # Embed the query
    query_embedding = model.encode([query]).tolist()
    
    # Query the collection
    results = collection.query(
        query_embeddings=query_embedding,
        n_results=n_results
    )
    
    if not results or not results["documents"] or not results["documents"][0]:
        return ""
    
    # Combine the top results
    context_chunks = results["documents"][0]
    return "\n\n".join(context_chunks)
