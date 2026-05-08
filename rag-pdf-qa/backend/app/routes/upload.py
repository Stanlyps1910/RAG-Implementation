from fastapi import APIRouter, UploadFile, File, HTTPException
from app.services.singleton import embedding_service
from app.services.pdf_parser import extract_text_from_pdf
from app.services.chunker import split_text_into_chunks

router = APIRouter(prefix="/api", tags=["Upload"])

@router.post("/upload-pdf")
async def upload_pdf(file: UploadFile = File(...)):
    try:
        text = await extract_text_from_pdf(file)
        chunks = split_text_into_chunks(text)
        embedding_service.add_chunks_to_db(chunks)
        return {
            "message": "PDF processed successfully",
            "filename": file.filename,
            "num_chunks": len(chunks)
        }
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to process PDF: {str(e)}")
