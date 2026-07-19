"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function UploadPage() {
  const router = useRouter();
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  const handleUpload = async () => {
    if (!file) {
      alert("Please select a PDF.");
      return;
    }

    setLoading(true);

    // Get logged-in user
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      alert("Please login first.");
      setLoading(false);
      return;
    }

    const fileName = `${Date.now()}-${file.name}`;

    // Upload PDF to Storage
    const { error: uploadError } = await supabase.storage
      .from("pdf-course-platfrom")
      .upload(fileName, file);

    if (uploadError) {
      alert(uploadError.message);
      setLoading(false);
      return;
    }

    // Get public URL
    const { data } = supabase.storage
      .from("pdf-course-platfrom")
      .getPublicUrl(fileName);

    const fileUrl = data.publicUrl;

    // Save details to database
    const { error: dbError } = await supabase.from("courses").insert({
      title: file.name,
      file_url: fileUrl,
      user_id: user.id,
    });

    setLoading(false);

    if (dbError) {
      alert(dbError.message);
      return;
    }

    alert("PDF Uploaded Successfully!");
    router.push("/dashboard");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white shadow-lg rounded-xl p-8 w-[500px]">
        <h1 className="text-3xl font-bold mb-6 text-center">
          Upload PDF
        </h1>

        <input
          type="file"
          accept=".pdf"
          onChange={(e) => setFile(e.target.files?.[0] || null)}
          className="mb-6 w-full"
        />

        <button
          onClick={handleUpload}
          disabled={loading}
          className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700"
        >
          {loading ? "Uploading..." : "Upload PDF"}
        </button>

        <button
          onClick={() => router.push("/dashboard")}
          className="w-full mt-4 bg-gray-500 text-white py-3 rounded-lg hover:bg-gray-600"
        >
          Back to Dashboard
        </button>
      </div>
    </div>
  );
}