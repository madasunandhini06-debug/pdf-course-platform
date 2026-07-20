# 📚 AI PDF to E-Course Platform

An AI-powered web application that converts PDF documents into interactive learning courses using **Google Gemini AI**. Upload PDFs, generate structured courses, chat with your documents, and create quizzes—all in one platform.

---

## 🚀 Features

- 📄 Upload PDF documents
- 🤖 AI Course Generation
- 💬 AI Chat with PDF
- 📝 AI Quiz Generator
- 📖 Built-in PDF Viewer
- ☁️ Supabase Cloud Storage
- 📥 Download PDFs

---

## 💻 Tech Stack

- **Frontend:** Next.js, React, TypeScript, Tailwind CSS
- **Backend:** FastAPI, Python
- **AI:** Google Gemini AI
- **Database & Storage:** Supabase
- **PDF Processing:** PyPDF

---

## 📂 Project Structure

```
PDF-Course-Platform
│
├── frontend
├── backend
└── README.md
```

---

## ⚙️ Installation

```bash
git clone https://github.com/madasunandhini06-debug/pdf-course-platform.git

cd pdf-course-platform
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

### Backend

```bash
cd backend

python -m venv venv
venv\Scripts\activate

pip install -r requirements.txt

python -m uvicorn main:app --reload
```

---

## 🔑 Environment Variable

Create a `.env` file:

```env
GOOGLE_API_KEY=YOUR_GEMINI_API_KEY
```

---

## 👨‍💻 Author

**Nandhini Madasu**

GitHub: https://github.com/madasunandhini06-debug

⭐ Star this repository if you found it useful!