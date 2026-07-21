from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from pypdf import PdfReader

import requests
import io
import os

import google.generativeai as genai
from dotenv import load_dotenv

# ===============================
# Load Environment Variables
# ===============================

load_dotenv()

genai.configure(api_key=os.getenv("GOOGLE_API_KEY"))

model = genai.GenerativeModel("gemini-3.1-flash-lite")

# ===============================
# FastAPI
# ===============================

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "https://pdf-course-platform-ten.vercel.app",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ===============================
# Request Models
# ===============================

class PDFRequest(BaseModel):
    pdf_url: str


class ChatRequest(BaseModel):
    pdf_url: str
    question: str


# ===============================
# Home
# ===============================

@app.get("/")
def home():
    return {
        "message": "Backend Running Successfully"
    }


# ===============================
# Generate AI Course
# ===============================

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
                text += page_text + "\n"

        if len(text.strip()) == 0:
            return {
                "course": "No readable text found inside this PDF."
            }

        # Limit PDF size
        text = text[:25000]

        prompt = f"""
You are an expert AI Course Creator.

Convert the following PDF into a professional learning course.

Generate in Markdown.

Include ALL of these sections.

# Course Title

# Course Description

# Estimated Learning Time

# Difficulty Level

# Prerequisites

# Learning Objectives

# Table of Contents

Generate FIVE chapters.

For EACH chapter include:

## Chapter Title

### Explanation

### Real-world Example

### Key Takeaways

### Summary

After all chapters generate:

# Final Summary

# Quiz

Generate 10 Multiple Choice Questions.

Each question should have:

A)

B)

C)

D)

Correct Answer

Explanation

PDF Content:

{text}
"""

        result = model.generate_content(prompt)

        return {
            "course": result.text
        }

    except Exception as e:

        print(e)

        return {
            "error": str(e)
        }


# ===============================
# AI Learning Companion Chatbot
# ===============================

@app.post("/chat")
async def chat(request: ChatRequest):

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
                text += page_text + "\n"

        if len(text.strip()) == 0:
            return {
                "answer": "No readable text found inside this PDF."
            }

        # Limit PDF size
        text = text[:25000]

        prompt = f"""
You are an AI Learning Companion.

Answer ONLY using the uploaded PDF.

If the answer is not available in the PDF, reply exactly:

"I couldn't find this information in the uploaded PDF."

You should:
- Explain difficult concepts
- Summarize topics
- Help students understand the PDF
- Keep answers clear and concise

PDF Content:

{text}

Student Question:

{request.question}
"""
        result = model.generate_content(prompt)

        return {
            "answer": result.text
        }
    except Exception as e:

        print(e)

        return {
            "error": str(e)
    }



# ===============================
# Generate AI Quiz
# ===============================

@app.post("/generate-quiz")
async def generate_quiz(request: PDFRequest):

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
                text += page_text + "\n"

        if len(text.strip()) == 0:
            return {
                "quiz": "No readable text found inside this PDF."
            }

        # Limit PDF size
        text = text[:25000]

        prompt = f"""
You are an AI Quiz Generator.

Create a professional quiz from the uploaded PDF.

Generate exactly 10 multiple-choice questions.

For each question include:

Question

A)

B)

C)

D)

Correct Answer

Explanation

PDF Content:

{text}
"""

        result = model.generate_content(prompt)

        return {
            "quiz": result.text
        }

    except Exception as e:

        print(e)

        return {
            "error": str(e)
        }