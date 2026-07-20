# 📚 AI PDF to E-Course Platform

An AI-powered web application that transforms PDF documents into interactive learning experiences. Upload any PDF to generate structured courses, ask questions with an AI chatbot, and practice with automatically generated quizzes.

---

## 🚀 Features

- 📄 Upload PDF documents
- 🤖 AI-generated course with structured chapters
- 💬 AI chatbot to answer questions from the PDF
- 📝 Automatic quiz generation
- ☁️ Secure PDF storage with Supabase
- ⚡ Fast and responsive interface

---

## 🛠️ Tech Stack

| Frontend | Backend | AI | Database |
|----------|----------|----|----------|
| Next.js | FastAPI | Google Gemini API | Supabase |

**Other Technologies**

- React
- Tailwind CSS
- Python
- PyPDF
- REST API

---

## 📸 Screenshots

### 🏠 Home Page

![Home](screenshots/home.png)

---

### 📄 Upload PDF

![Upload](screenshots/upload.png)

---

### 🤖 AI Course Generation

![Course](screenshots/course.png)

---

### 💬 AI Chatbot

![Chat](screenshots/chat.png)

---

### 📝 AI Quiz

![Quiz](screenshots/quiz.png)

---

## 📂 Project Structure

```text
PDF-Course-Platform
│
├── frontend
├── backend
├── screenshots
├── README.md
└── ...
```

---

## ⚙️ Installation

### Clone Repository

```bash
git clone https://github.com/madasunandhini06-debug/pdf-course-platform.git
cd pdf-course-platform
```

### Backend

```bash
cd backend

python -m venv venv

venv\Scripts\activate

pip install -r requirements.txt

python -m uvicorn main:app --reload
```

### Frontend

```bash
cd frontend

npm install

npm run dev
```

---

## 🌐 Environment Variables

Create a `.env` file inside the **backend** folder.

```env
GOOGLE_API_KEY=YOUR_GEMINI_API_KEY
```

---

## 📖 How It Works

1. Upload a PDF document.
2. The PDF is stored in Supabase.
3. AI extracts the content.
4. Generate an interactive course.
5. Ask questions using the AI chatbot.
6. Practice with AI-generated quizzes.

---

## 👩‍💻 Author

**Nandhini Madasu**

- GitHub: https://github.com/madasunandhini06-debug

---

⭐ If you like this project, consider giving it a star on GitHub!