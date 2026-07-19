import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-indigo-100 to-white flex items-center justify-center">
      <div className="max-w-5xl text-center px-6">

        <h1 className="text-6xl font-extrabold text-indigo-700">
          AI PDF to E-Course Platform
        </h1>

        <p className="mt-6 text-xl text-gray-600">
          Upload any PDF and instantly convert it into an AI-powered interactive
          learning course with quizzes, chatbot assistance, and progress tracking.
        </p>

        <div className="mt-10 flex justify-center gap-5">
          <Link
            href="/register"
            className="bg-indigo-600 text-white px-8 py-4 rounded-lg hover:bg-indigo-700"
          >
            Get Started
          </Link>

          <Link
            href="/login"
            className="border border-indigo-600 text-indigo-600 px-8 py-4 rounded-lg hover:bg-indigo-50"
          >
            Login
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mt-20">

          <div className="bg-white shadow rounded-xl p-6">
            📄
            <h2 className="font-bold mt-3">Upload PDF</h2>
            <p className="text-gray-500 mt-2">
              Upload study material, books or research papers.
            </p>
          </div>

          <div className="bg-white shadow rounded-xl p-6">
            🤖
            <h2 className="font-bold mt-3">AI Course</h2>
            <p className="text-gray-500 mt-2">
              Generate structured chapters automatically.
            </p>
          </div>

          <div className="bg-white shadow rounded-xl p-6">
            💬
            <h2 className="font-bold mt-3">AI Chatbot</h2>
            <p className="text-gray-500 mt-2">
              Ask questions from your uploaded PDF.
            </p>
          </div>

          <div className="bg-white shadow rounded-xl p-6">
            📝
            <h2 className="font-bold mt-3">Quiz</h2>
            <p className="text-gray-500 mt-2">
              Auto-generated chapter quizzes.
            </p>
          </div>

          <div className="bg-white shadow rounded-xl p-6">
            📈
            <h2 className="font-bold mt-3">Progress</h2>
            <p className="text-gray-500 mt-2">
              Resume learning anytime.
            </p>
          </div>

          <div className="bg-white shadow rounded-xl p-6">
            ☁️
            <h2 className="font-bold mt-3">Cloud Storage</h2>
            <p className="text-gray-500 mt-2">
              Securely stored using Supabase.
            </p>
          </div>

        </div>

      </div>
    </main>
  );
}