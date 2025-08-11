'use client';

import ExamForm from '@/components/ExamForm';

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/50 to-indigo-100/50">
      <div className="container mx-auto px-4 py-8 max-w-5xl">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 mb-4">
            Prueba Práctica – Implementador AchieveApex
          </h1>
          <div className="w-32 h-1 bg-gradient-to-r from-blue-500 to-indigo-600 mx-auto rounded-full"></div>
        </div>
        <p className="text-gray-700 text-center mb-8">
          Completa las siguientes secciones. Tus respuestas se guardarán automáticamente en tu navegador (localStorage). 
          Cuando termines, pulsa el botón &quot;Generar PDF&quot; para descargar un archivo con todas tus respuestas. 
          Este PDF deberás compartirlo con el evaluador.
        </p>
        <ExamForm />
      </div>
    </main>
  );
}
