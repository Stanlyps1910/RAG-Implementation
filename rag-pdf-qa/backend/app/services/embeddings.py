from chromadb import PersistentClient
from chromadb.utils import embedding_functions
from app.config import CHROMA_PERSIST_PATH

# --- Embeddings Explanation ---
# Embeddings: Numerical representations of text meaning. Similar text = similar numbers.
# ChromaDB: Free vector database that stores embeddings and does similarity search.
class EmbeddingService:
    def __init__(self):
        # Persistent ChromaDB client (saves to chroma_db folder)
        self.chroma_client = PersistentClient(path=CHROMA_PERSIST_PATH)
        
        # Use free sentence-transformers model to generate embeddings
        self.embedding_func = embedding_functions.SentenceTransformerEmbeddingFunction(
            model_name="all-MiniLM-L6-v2"
        )
        
        # Collection = table to store PDF chunks and embeddings
        self.collection = self.chroma_client.get_or_create_collection(
            name="pdf_knowledge_base",
            embedding_function=self.embedding_func
        )
    
    def add_chunks_to_db(self, chunks: list[str]):
        # Clear old data (each upload replaces previous PDF for simplicity)
        self.collection.delete(where={"source": "pdf"})
        self.collection.add(
            documents=chunks,
            metadatas=[{"source": "pdf"} for _ in chunks],
            ids=[f"chunk_{i}" for i in range(len(chunks))]
        )
    
    def query_relevant_chunks(self, question: str, top_k: int = 5) -> list[str]:
        # Find top_k chunks most similar to the question
        results = self.collection.query(
            query_texts=[question],
            n_results=top_k
        )
        return results["documents"][0] if results["documents"] else []
