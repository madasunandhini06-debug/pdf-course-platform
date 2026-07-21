"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { supabase } from "@/lib/supabase";

const PDFViewer = dynamic(() => import("@/components/PDFViewer"), {
  ssr: false,
});

export default function CoursePage() {
  const { id } = useParams();

  const [course, setCourse] = useState<any>(null);
  const [aiCourse, setAiCourse] = useState("");
  const [generating, setGenerating] = useState(false);

  // AI Chat
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [asking, setAsking] = useState(false);

  // Quiz
  const [quiz, setQuiz] = useState("");
  const [generatingQuiz, setGeneratingQuiz] = useState(false);

  useEffect(() => {
    fetchCourse();
  }, []);

  const fetchCourse = async () => {
    const { data, error } = await supabase
      .from("courses")
      .select("*")
      .eq("id", id)
      .single();

    if (!error) {
      setCourse(data);
    }
  };

  const generateCourse = async () => {
  if (!course) return;

  setGenerating(true);

  try {
    console.log("PDF URL:", course.file_url);

    const response = await fetch(
      "https://blissful-reprieve-production-fec8.up.railway.app/generate-course",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          pdf_url: course.file_url,
        }),
      }
    );

    console.log("Status:", response.status);

    const data = await response.json();

    console.log("Response:", data);

    if (!response.ok) {
      alert(JSON.stringify(data));
      return;
    }

    setAiCourse(data.course);
  } catch (err) {
    console.error("Error:", err);
    alert("Backend connection failed.");
  }

  setGenerating(false);
};

  const askAI = async () => {
    if (!question.trim()) {
      alert("Please enter a question.");
      return;
    }

    setAsking(true);

    try {
      const response = await fetch("https://blissful-reprieve-production-fec8.up.railway.app/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          pdf_url: course.file_url,
          question: question,
        }),
      });

      const data = await response.json();

      if (data.error) {
        alert(data.error);
      } else {
        setAnswer(data.answer);
      }
    } catch (err) {
      console.error(err);
      alert("Backend connection failed.");
    }

    setAsking(false);
  };

  const generateQuiz = async () => {
    if (!course) return;

    setGeneratingQuiz(true);

    try {
      const response = await fetch("https://blissful-reprieve-production-fec8.up.railway.app/generate-quiz", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          pdf_url: course.file_url,
        }),
      });

      const data = await response.json();

      if (data.error) {
        alert(data.error);
      } else {
        setQuiz(data.quiz);
      }
    } catch (err) {
      console.error(err);
      alert("Backend connection failed.");
    }

    setGeneratingQuiz(false);
  };

  if (!course) {
    return <h1 className="text-center mt-10">Loading...</h1>;
  }

  return (
        <div className="min-h-screen bg-gray-100 p-10">
      <div className="max-w-5xl mx-auto bg-white rounded-xl shadow-lg p-8">

        <h1 className="text-4xl font-bold mb-4">{course.title}</h1>

        <p className="text-gray-500 mb-6">
          Uploaded on {new Date(course.created_at).toLocaleString()}
        </p>

        <PDFViewer fileUrl={course.file_url} />

        <div className="flex flex-wrap gap-4 mt-8">

          <button
            onClick={generateCourse}
            disabled={generating}
            className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg"
          >
            {generating ? "Generating..." : "Generate AI Course"}
          </button>

          <button
            onClick={generateQuiz}
            disabled={generatingQuiz}
            className="bg-orange-600 hover:bg-orange-700 text-white px-6 py-3 rounded-lg"
          >
            {generatingQuiz ? "Generating Quiz..." : "Generate Quiz"}
          </button>

          <a
            href={course.file_url}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg"
          >
            Open PDF
          </a>

          <a
            href={course.file_url}
            download
            className="bg-green-600 text-white px-6 py-3 rounded-lg"
          >
            Download PDF
          </a>

        </div>

        {aiCourse && (
          <div className="mt-10 bg-gray-100 p-6 rounded-lg">
            <h2 className="text-3xl font-bold mb-4">
              AI Generated Course
            </h2>

            <pre className="whitespace-pre-wrap text-gray-800">
              {aiCourse}
            </pre>
          </div>
        )}

        {quiz && (
          <div className="mt-10 bg-yellow-50 border border-yellow-300 p-6 rounded-lg">
            <h2 className="text-3xl font-bold mb-4">
              📝 AI Generated Quiz
            </h2>

            <div className="whitespace-pre-wrap text-gray-800 leading-7">
              {quiz}
            </div>
          </div>
        )}

        <div className="mt-10 bg-white border rounded-xl p-6 shadow">

          <h2 className="text-2xl font-bold mb-4">
            🤖 AI Learning Companion
          </h2>

          <textarea
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Ask anything about this PDF..."
            className="w-full border rounded-lg p-3 h-28"
          />

          <button
            onClick={askAI}
            disabled={asking}
            className="mt-4 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg"
          >
            {asking ? "Thinking..." : "Ask AI"}
          </button>

          {answer && (
            <div className="mt-6 bg-gray-100 p-4 rounded-lg">
              <h3 className="font-bold text-lg mb-2">
                AI Response
              </h3>

              <div className="whitespace-pre-wrap text-gray-700 leading-7">
                {answer}
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
}