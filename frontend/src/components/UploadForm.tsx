import React, { useState } from "react";
import { Link } from "react-router-dom";
import ReactMarkdown from "react-markdown";

const UploadForm: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [repoUrl, setRepoUrl] = useState<string>("");
  const [status, setStatus] = useState<"idle" | "uploading" | "done" | "error">("idle");
  const [markdowns, setMarkdowns] = useState<Record<string, string>>({});
  const [openSection, setOpenSection] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("uploading");

    try {
      let res;
      if (file) {
        const formData = new FormData();
        formData.append("file", file);
        res = await fetch("http://localhost:8000/upload", {
          method: "POST",
          body: formData,
        });
      } else if (repoUrl) {
        res = await fetch("http://localhost:8000/from-repo", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ url: repoUrl }),
        });
      } else {
        setStatus("error");
        return;
      }

      if (!res.ok) throw new Error("Upload failed");

      const data = await res.json();
      setMarkdowns(data.readmes);
      setStatus("done");
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  };

  const handleCopy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      alert("Contenido copiado al portapapeles");
    } catch (err) {
      console.error("Error al copiar", err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 text-gray-800 px-6 pt-24 pb-12">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 bg-black text-white shadow z-10 py-4 px-6 flex justify-between items-center">
        <h1 className="text-xl font-bold">AutoDoc.AI</h1>
        <nav>
          <Link
            to="/"
            className="text-sm bg-white text-black hover:bg-gray-100 px-3 py-1 rounded transition"
          >
            Inicio
          </Link>
        </nav>
      </header>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-lg mx-auto p-8 bg-white rounded-2xl shadow-lg"
      >
        <h1 className="text-2xl font-extrabold mb-6 text-center text-gray-900">
          📁 Generador de Documentación
        </h1>

        <input
          type="file"
          accept=".zip"
          onChange={(e) => setFile(e.target.files?.[0] || null)}
          className="w-full border border-gray-300 rounded p-2 mb-4"
        />

        <div className="text-center text-sm mb-4 text-gray-500">o</div>

        <input
          type="url"
          placeholder="https://github.com/user/repo"
          value={repoUrl}
          onChange={(e) => setRepoUrl(e.target.value)}
          className="w-full border border-gray-300 rounded p-2 mb-6"
        />

        <button
          type="submit"
          disabled={(status === "uploading") || (!file && !repoUrl)}
          className="w-full bg-black text-white py-2 rounded hover:bg-gray-800 disabled:opacity-50 transition"
        >
          {status === "uploading" ? "Generando..." : "Subir o importar"}
        </button>

        {status === "uploading" && (
          <p className="text-sm text-center mt-2 text-gray-600">
            Este proceso podría tardar unos minutos...
          </p>
        )}

        {status === "error" && (
          <p className="text-red-600 mt-4 text-center font-medium">
            ❌ Error al subir archivo o importar repositorio
          </p>
        )}
      </form>

      {/* Resultados */}
      {status === "done" && (
        <div className="max-w-4xl mx-auto mt-12">
          <h2 className="text-2xl font-bold mb-6 text-gray-900">📄 Documentación Generada</h2>
          {Object.entries(markdowns).map(([filename, content]) => (
            <div key={filename} className="mb-4 border border-gray-300 rounded overflow-hidden">
              <div className="flex items-center justify-between px-4 py-3 bg-white hover:bg-gray-50 cursor-pointer">
                <button
                  onClick={() => setOpenSection(openSection === filename ? null : filename)}
                  className="text-left font-semibold flex-1 text-gray-800"
                >
                  {openSection === filename ? "▼" : "▶"} {filename}
                </button>
                <button
                  onClick={() => handleCopy(content)}
                  className="text-sm bg-black text-white hover:bg-gray-800 px-3 py-1 rounded transition"
                >
                  📋 Copiar
                </button>
              </div>
              {openSection === filename && (
                <div className="px-4 pb-4 bg-white">
                  <div className="prose max-w-none">
                    <ReactMarkdown>{content}</ReactMarkdown>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default UploadForm;
