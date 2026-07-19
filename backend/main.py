from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from pypdf import PdfReader
import requests
import io

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class PDFRequest(BaseModel):
    pdf_url: str


@app.get("/")
def home():
    return {"message": "Backend Running Successfully"}


@app.post("/generate-course")
async def generate_course(request: PDFRequest):
    try:
        # Download PDF
        response = requests.get(request.pdf_url)
        response.raise_for_status()

        pdf_file = io.BytesIO(response.content)
        reader = PdfReader(pdf_file)

        text = ""

        for page in reader.pages:
            page_text = page.extract_text()
            if page_text:
                text += page_text

        if not text.strip():
            return {"course": "No readable text found in this PDF."}

        course = f"""
# 📘 AI Generated Course

## Course Title
Introduction to {text[:40]}

## Summary
This course is generated from the uploaded PDF. It introduces the key concepts found in the document and organizes them into a simple learning path.

## Chapter 1
Introduction

## Chapter 2
Core Concepts

## Chapter 3
Detailed Explanation

## Chapter 4
Applications

## Chapter 5
Conclusion

## Important Points
• Understand the basics
• Learn the important concepts
• Practice using examples
• Review the document
• Complete the exercises

## Quiz

1. What is the main topic of this PDF?
2. Explain the important concepts.
3. List two applications.
4. What did you learn from this document?
5. Summarize the PDF in your own words.
"""

        return {"course": course}

    except Exception as e:
        print("ERROR:", e)
        return {"error": str(e)}