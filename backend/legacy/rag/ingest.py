import os
import glob
from chromadb import PersistentClient
from sentence_transformers import SentenceTransformer

# Load environment variables (if any)
from dotenv import load_dotenv
load_dotenv()

# Initialize Chroma DB
CHROMA_DB_PATH = os.getenv("CHROMA_DB_PATH", "./chroma_db")
client = PersistentClient(path=CHROMA_DB_PATH)

# Initialize embedding model
model = SentenceTransformer("BAAI/bge-small-en-v1.5")

# Create or get collection
collection = client.get_or_create_collection(name="portfolio")

def ingest_data():
    data_dir = os.path.join(os.path.dirname(__file__), '..', 'data')
    md_files = glob.glob(os.path.join(data_dir, "*.md"))
    
    docs = []
    ids = []
    
    for file_path in md_files:
        filename = os.path.basename(file_path)
        with open(file_path, "r", encoding="utf-8") as f:
            content = f.read()
            # Basic chunking: split by sections or just store the whole document 
            # if they are small (like in this case). Let's chunk by double newline to separate logical blocks.
            chunks = content.split("\n\n")
            for i, chunk in enumerate(chunks):
                if chunk.strip():
                    docs.append(chunk.strip())
                    ids.append(f"{filename}_{i}")
                    
    if not docs:
        print("No data found to ingest.")
        return

    print(f"Ingesting {len(docs)} chunks...")
    
    # Generate embeddings
    embeddings = model.encode(docs).tolist()
    
    # Add to Chroma
    collection.upsert(
        documents=docs,
        embeddings=embeddings,
        ids=ids
    )
    print("Ingestion complete.")

if __name__ == "__main__":
    ingest_data()
