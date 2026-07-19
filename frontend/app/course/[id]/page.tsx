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
      const response = await fetch("http://127.0.0.1:8000/generate-course", {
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
        setAiCourse(data.course);
      }
    } catch (err) {
      console.error(err);
      alert("Backend connection failed.");
    }

    setGenerating(false);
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

        <div className="flex gap-4 mt-8">
          <button
            onClick={generateCourse}
            disabled={generating}
            className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg"
          >
            {generating ? "Generating..." : "Generate AI Course"}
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
      </div>
    </div>
  );
}