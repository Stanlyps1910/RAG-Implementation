from fastapi import APIRouter
from pydantic import BaseModel, Field
from app.services.singleton import embedding_service
from app.services.rag_pipeline import RAGPipeline

router = APIRouter(prefix="/api", tags=["Query"])
rag_pipeline = RAGPipeline(embedding_service)

class QuestionRequest(BaseModel):
    question: str = Field(..., min_length=1, max_length=2000)

@router.post("/ask-question")
async def ask_question(request: QuestionRequest):
    return await rag_pipeline.generate_answer(request.question)
