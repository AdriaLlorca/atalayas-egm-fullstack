"use client";

import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function GuestPage() {
  const [isMounted, setIsMounted] = useState(false);

  // 1. ESTO ES LO QUE TE FALTA: Activa la página al cargar
  useEffect(() => {
    setIsMounted(true);
  }, []);

  // 2. Si no ha cargado el cliente, no mostramos nada para evitar errores
  if (!isMounted) {
    return null;
  }

  return (
    <div className="min-h-screen bg-[#f5f5f7] text-[#1d1d1f] flex flex-col antialiased">
      
      {/* Navegación */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200 w-full px-6 py-4">
        <nav className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[#0071e3] rounded-lg flex items-center justify-center shrink-0 shadow-sm">
              <span className="text-white font-bold text-sm">A</span>
            </div>
            <span className="text-[#1d1d1f] font-bold text-xl tracking-tight">Atalayas</span>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/login" className="px-4 py-2 text-sm font-medium text-[#1d1d1f] hover:text-[#0071e3] transition-colors rounded-xl">
              Iniciar Sesión
            </Link>
            <Link href="/register" className="px-5 py-2.5 text-sm font-semibold text-white bg-[#0071e3] hover:bg-[#007edc] transition-colors rounded-xl shadow-sm">
              Registrarse
            </Link>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <main className="flex-1">
        <section className="bg-white py-24 px-6 text-center">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-extrabold tracking-tighter text-[#1d1d1f] mb-8">
              Simplifica la gestión de <br /> tu empresa y empleados.
            </h1>
            <p className="text-xl text-[#86868b] mb-12 font-medium">
              Atalayas centraliza cursos, documentos y servicios en un solo lugar. Una herramienta potente diseñada para equipos modernos.
            </p>
            <Link href="/register" className="px-8 py-4 text-lg font-bold text-white bg-[#0071e3] hover:bg-[#007edc] transition-all rounded-2xl shadow-lg shadow-[#0071e3]/20">
              Comenzar ahora
            </Link>
          </div>
        </section>

        {/* Tarjetas de Beneficios */}
        <section className="bg-[#f5f5f7] py-20 px-6">
          <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-3xl border border-gray-200 shadow-sm">
              <div className="text-3xl mb-4">🏢</div>
              <h3 className="text-xl font-bold mb-2">Empresas</h3>
              <p className="text-[#86868b]">Administra perfiles corporativos y supervisa solicitudes.</p>
            </div>
            <div className="bg-white p-8 rounded-3xl border border-gray-200 shadow-sm">
              <div className="text-3xl mb-4">📚</div>
              <h3 className="text-xl font-bold mb-2">Capacitación</h3>
              <p className="text-[#86868b]">Asigna cursos y realiza seguimiento del progreso.</p>
            </div>
            <div className="bg-white p-8 rounded-3xl border border-gray-200 shadow-sm">
              <div className="text-3xl mb-4">🔧</div>
              <h3 className="text-xl font-bold mb-2">Servicios</h3>
              <p className="text-[#86868b]">Accede a servicios y gestiona documentos rápidamente.</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-white border-t border-gray-100 py-8 text-center">
        <p className="text-sm text-[#86868b]">&copy; 2026 Atalayas. Todos los derechos reservados.</p>
      </footer>
    </div>
  );
}