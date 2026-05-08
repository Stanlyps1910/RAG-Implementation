import re
from app.config import CHUNK_SIZE, CHUNK_OVERLAP

def split_text_into_chunks(text: str) -> list[str]:
    if not text.strip():
        return []

    sentences = re.split(r'(?<=[.!?])\s+', text.strip())
    chunks = []
    current = []
    current_len = 0

    for sentence in sentences:
        if not sentence.strip():
            continue
        if current_len + len(sentence) > CHUNK_SIZE and current:
            chunks.append(' '.join(current))
            overlap = []
            overlap_len = 0
            for s in reversed(current):
                if overlap_len + len(s) > CHUNK_OVERLAP:
                    break
                overlap.insert(0, s)
                overlap_len += len(s)
            current = overlap
            current_len = overlap_len

        current.append(sentence)
        current_len += len(sentence)

    if current:
        chunks.append(' '.join(current))

    return chunks
