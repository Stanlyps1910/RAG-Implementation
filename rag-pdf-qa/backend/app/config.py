from dotenv import load_dotenv

load_dotenv()

CHROMA_PERSIST_PATH = "./chroma_db"

CHUNK_SIZE = 1000
CHUNK_OVERLAP = 200

TOP_K_CHUNKS = 5
OLLAMA_MODEL = "llama3.2:1b"
