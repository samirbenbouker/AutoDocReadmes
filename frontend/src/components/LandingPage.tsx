import React from "react";
import { Link } from "react-router-dom";

const LandingPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-white text-gray-800">
      {/* Header */}
      <header className="w-full py-6 px-8 bg-black text-white flex justify-between items-center">
        <h1 className="text-xl font-bold">📚 AutoDoc.AI</h1>
        <Link
          to="/generar"
          className="bg-white text-black px-4 py-2 rounded hover:bg-gray-200"
        >
          Generar documentación
        </Link>
      </header>

      {/* Hero */}
      <section className="text-center py-24 px-6 bg-gray-100">
        <h2 className="text-4xl font-bold mb-4 max-w-2xl mx-auto leading-tight">
          Documentación técnica instantánea con IA, sin esfuerzo.
        </h2>
        <p className="text-lg max-w-xl mx-auto text-gray-600">
          AutoDoc.AI analiza tu repositorio y genera documentación profesional:
          estructura, APIs, onboarding, explicaciones de código, y más.
        </p>
        <Link
          to="/generar"
          className="mt-8 inline-block bg-black text-white px-6 py-3 rounded-xl shadow hover:bg-gray-800"
        >
          Probar ahora
        </Link>
      </section>

      {/* Beneficios */}
      <section className="py-20 px-6 text-center">
        <h3 className="text-2xl font-bold mb-10">¿Por qué usar AutoDoc.AI?</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <div className="bg-gray-100 p-6 rounded-xl shadow">
            <p className="font-semibold">📁 Estructura clara</p>
            <p className="text-gray-600 mt-2">Detectamos y explicamos la arquitectura de tu proyecto automáticamente.</p>
          </div>
          <div className="bg-gray-100 p-6 rounded-xl shadow">
            <p className="font-semibold">🧠 Explicación del código</p>
            <p className="text-gray-600 mt-2">Cada archivo es analizado y resumido con IA.</p>
          </div>
          <div className="bg-gray-100 p-6 rounded-xl shadow">
            <p className="font-semibold">⚙️ Documentación de API</p>
            <p className="text-gray-600 mt-2">Extraemos endpoints, parámetros y respuestas de tu backend.</p>
          </div>
          <div className="bg-gray-100 p-6 rounded-xl shadow">
            <p className="font-semibold">🚀 Onboarding instantáneo</p>
            <p className="text-gray-600 mt-2">Generamos guías para nuevos desarrolladores según el stack detectado.</p>
          </div>
          <div className="bg-gray-100 p-6 rounded-xl shadow">
            <p className="font-semibold">📦 100% automático</p>
            <p className="text-gray-600">Solo sube tu .zip y descarga la documentación en minutos.</p>
          </div>
          <div className="bg-gray-100 p-6 rounded-xl shadow">
            <p className="font-semibold">🔐 Seguro y temporal</p>
            <p className="text-gray-600">Nada se guarda, y todo se limpia automáticamente tras unos minutos.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white text-center py-8 mt-20">
        <p className="mb-2">Desarrollado por AutoDoc.AI — Open Source & Gratis</p>
        <Link to="/generar" className="underline text-sm">
          Subir proyecto ahora
        </Link>
      </footer>
    </div>
  );
};

export default LandingPage;
