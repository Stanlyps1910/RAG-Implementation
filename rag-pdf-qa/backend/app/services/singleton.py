import sys
from app.services.embeddings import EmbeddingService

try:
    embedding_service = EmbeddingService()
except Exception as e:
    print(f"Failed to initialize embedding service: {e}", file=sys.stderr)
    sys.exit(1)
