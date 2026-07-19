"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";

interface Course {
  id: string;
  title: string;
  file_url: string;
  created_at: string;
}

export default function Dashboard() {
  const router = useRouter();

  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    const { data, error } = await supabase
      .from("courses")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.log(error);
    } else {
      setCourses(data || []);
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <div className="max-w-5xl mx-auto">

        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold">
            My Courses
          </h1>

          <button
            onClick={() => router.push("/upload")}
            className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700"
          >
            Upload PDF
          </button>
        </div>

        {loading ? (
          <h2>Loading...</h2>
        ) : courses.length === 0 ? (
          <h2>No PDFs uploaded yet.</h2>
        ) : (
          <div className="grid gap-5">
            {courses.map((course) => (
              <div
                key={course.id}
                className="bg-white shadow rounded-xl p-5 flex justify-between items-center"
              >
                <div>
                  <h2 className="text-xl font-bold">
                    {course.title}
                  </h2>

                  <p className="text-gray-500 text-sm">
                    {new Date(course.created_at).toLocaleString()}
                  </p>
                </div>

               <button
  onClick={() => router.push(`/course/${course.id}`)}
  className="bg-green-600 text-white px-5 py-2 rounded-lg"
>
  Open Course
</button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}