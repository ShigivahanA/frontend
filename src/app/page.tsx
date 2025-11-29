"use client";
import { useState } from "react";

export default function Home() {
  const [file, setFile] = useState(null);
  const [target, setTarget] = useState("");
  const [downloadUrl, setDownloadUrl] = useState("");

  const handleUpload = async () => {
    const form = new FormData();
    form.append("file", file);
    form.append("targetSize", target);

    const res = await fetch("http://localhost:5000/compress", {
      method: "POST",
      body: form
    });

    const data = await res.json();
    if (data.success) {
      setDownloadUrl(
        `http://localhost:5000/download/${data.filename}`
      );
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="bg-premium-card p-10 rounded-xl w-full max-w-lg shadow-xl">
        <h1 className="text-3xl font-semibold mb-6 text-center">
          PDF Compressor Pro
        </h1>

        <input
          type="file"
          className="mb-4 w-full bg-premium-bg p-3 rounded"
          onChange={(e) => setFile(e.target.files[0])}
        />

        <input
          type="number"
          placeholder="Target size (KB)"
          className="mb-4 w-full bg-premium-bg p-3 rounded"
          onChange={(e) => setTarget(e.target.value)}
        />

        <button
          onClick={handleUpload}
          className="bg-premium-accent w-full py-3 rounded text-white hover:bg-premium-soft transition"
        >
          Compress PDF
        </button>

        {downloadUrl && (
          <a
            href={downloadUrl}
            className="block mt-4 bg-green-600 py-3 rounded text-center"
            download
          >
            Download PDF
          </a>
        )}
      </div>
    </div>
  );
}
