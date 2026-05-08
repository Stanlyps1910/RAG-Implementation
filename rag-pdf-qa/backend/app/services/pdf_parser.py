import io
from fastapi import UploadFile, HTTPException
import PyPDF2

MAX_FILE_SIZE = 20 * 1024 * 1024

async def extract_text_from_pdf(file: UploadFile) -> str:
    if not file.filename.endswith(".pdf"):
        raise HTTPException(status_code=400, detail="Only PDF files allowed")

    file_bytes = await file.read()
    if len(file_bytes) > MAX_FILE_SIZE:
        raise HTTPException(status_code=400, detail="File too large (max 20MB)")

    try:
        pdf_reader = PyPDF2.PdfReader(io.BytesIO(file_bytes))

        full_text = ""
        for page in pdf_reader.pages:
            page_text = page.extract_text()
            if page_text:
                full_text += page_text + "\n"

        if not full_text.strip():
            raise HTTPException(status_code=400, detail="No text found (scanned PDFs not supported)")
        return full_text
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"PDF parse failed: {str(e)}")
