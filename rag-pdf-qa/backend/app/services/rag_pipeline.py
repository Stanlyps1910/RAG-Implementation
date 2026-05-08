import asyncio
import sys
import ollama
from app.config import TOP_K_CHUNKS, OLLAMA_MODEL

class RAGPipeline:
    def __init__(self, embedding_service):
        self.embedding_service = embedding_service

    async def generate_answer(self, question: str) -> dict:
        chunks = self.embedding_service.query_relevant_chunks(question, TOP_K_CHUNKS)
        if not chunks:
            return {"answer": "Upload a PDF first, no content found.", "error": None}

        context = "\n".join(chunks)
        prompt = f"""<|begin_of_text|><|start_header_id|>system<|end_header_id|>

You are a helpful QA assistant. Answer the question based ONLY on the context provided. If the context contains the answer, give a clear and direct answer. If the context does not contain enough information, say "I don't have enough info."<|eot_id|><|start_header_id|>user<|end_header_id|>

Context:
{context}

Question: {question}<|eot_id|><|start_header_id|>assistant<|end_header_id|>"""

        try:
            response = await asyncio.to_thread(
                ollama.generate,
                model=OLLAMA_MODEL,
                prompt=prompt,
                options={"temperature": 0.1, "num_predict": 512}
            )
            return {"answer": response["response"].strip(), "error": None}
        except Exception as e:
            print(f"RAG pipeline error: {e}", file=sys.stderr)
            return {"answer": f"Something went wrong. Try again later.", "error": "api_error"}
