'use client';

import { useState, useEffect } from 'react';
import jsPDF from 'jspdf';
import { useIsClient } from '@/hooks/useIsClient';

interface FormData {
  candidateName: string;
  systemPrompt: string;
  flowDescription: string;
  apiEndpoint: string;
  apiParams: string;
  apiErrors: string;
  apiMessage: string;
  crmDiff: string;
  crmFields: string;
  crmStages: string;
  crmActivities: string;
  wabaDiff: string;
  templateCategories: string;
  metaSteps: string;
  adMessages: string;
  implementationPlan: string;
  goLiveMessage: string;
  supportPlan: string;
  upsellAction: string;
}

const initialFormData: FormData = {
  candidateName: '',
  systemPrompt: '',
  flowDescription: '',
  apiEndpoint: '',
  apiParams: '',
  apiErrors: '',
  apiMessage: '',
  crmDiff: '',
  crmFields: '',
  crmStages: '',
  crmActivities: '',
  wabaDiff: '',
  templateCategories: '',
  metaSteps: '',
  adMessages: '',
  implementationPlan: '',
  goLiveMessage: '',
  supportPlan: '',
  upsellAction: '',
};

export default function ExamForm() {
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const isClient = useIsClient();

  useEffect(() => {
    if (!isClient) return;
    
    const savedData = { ...initialFormData };
    Object.keys(initialFormData).forEach((key) => {
      const saved = localStorage.getItem(key);
      if (saved) {
        savedData[key as keyof FormData] = saved;
      }
    });
    setFormData(savedData);
  }, [isClient]);

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (isClient) {
      localStorage.setItem(field, value);
    }
  };

  const generatePDF = () => {
    const doc = new jsPDF();
    let y = 15;
    let currentPageNumber = 1;
    const lineHeight = 7;
    const pageWidth = doc.internal.pageSize.width;

    // Header simple
    const addHeader = () => {
      // Fondo del header
      doc.setFillColor(59, 130, 246); // blue-500
      doc.rect(0, 0, pageWidth, 25, 'F');
      
      // Título
      doc.setTextColor(255, 255, 255);
      doc.setFontSize(16);
      doc.setFont('helvetica', 'bold');
      doc.text('Prueba Practica - Implementador AchieveApex', pageWidth / 2, 15, { align: 'center' });
      
      y = 35;
    };

    // Footer con paginación
    const addFooter = (pageNum: number) => {
      doc.setTextColor(107, 114, 128); // gray-500
      doc.setFontSize(10);
      doc.setFont('helvetica', 'normal');
      const currentDate = new Date().toLocaleDateString('es-ES');
      doc.text(`Pagina ${pageNum} - ${currentDate}`, pageWidth / 2, 285, { align: 'center' });
    };

    // Función para verificar espacio y nueva página
    const checkPageSpace = (requiredSpace: number) => {
      if (y + requiredSpace > 270) {
        addFooter(currentPageNumber);
        doc.addPage();
        currentPageNumber++;
        addHeader();
      }
    };

    // Función simple para agregar sección
    const addSection = (title: string, value: string) => {
      checkPageSpace(25);
      
      doc.setFontSize(14);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(0, 0, 0);
      doc.text(title, 10, y);
      y += lineHeight;
      
      doc.setFontSize(11);
      doc.setFont('helvetica', 'normal');
      const lines = doc.splitTextToSize(value || 'No respondido', 180);
      lines.forEach((line: string) => {
        checkPageSpace(lineHeight);
        doc.text(line, 10, y);
        y += lineHeight;
      });
      y += lineHeight;
    };

    // Inicializar
    addHeader();

    // Título principal
    doc.setFontSize(16);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(0, 0, 0);
    y += lineHeight;

    // Secciones
    addSection('Nombre del candidato:', formData.candidateName);
    addSection('Parte 1 - System prompt para IA', formData.systemPrompt);
    addSection('Parte 1 - Descripcion del flujo en AchieveApex', formData.flowDescription);
    addSection('Parte 2 - API de clima - Endpoint', formData.apiEndpoint);
    addSection('Parte 2 - API de clima - Parametros', formData.apiParams);
    addSection('Parte 2 - API de clima - Manejo de errores', formData.apiErrors);
    addSection('Parte 2 - API de clima - Mensaje al usuario', formData.apiMessage);
    addSection('Parte 3 - CRM - Diferencia Contacto/Compania/Negocio', formData.crmDiff);
    addSection('Parte 3 - CRM - Campos minimos y justificacion', formData.crmFields);
    addSection('Parte 3 - CRM - Etapas del pipeline y criterios', formData.crmStages);
    addSection('Parte 3 - CRM - Actividades y proximos pasos', formData.crmActivities);
    addSection('Parte 4 - WABA vs Phone Number ID; Ventana de 24h vs Plantillas', formData.wabaDiff);
    addSection('Parte 4 - Categorias de plantillas y ejemplos', formData.templateCategories);
    addSection('Parte 4 - Verificacion de negocio y Embedded Signup', formData.metaSteps);
    addSection('Parte 4 - Mensajes de anuncios y CRM', formData.adMessages);
    addSection('Parte 5 - Plan de implementacion y checklist de cierre', formData.implementationPlan);
    addSection('Parte 5 - Mensaje de Go-Live y soporte', formData.goLiveMessage);
    addSection('Parte 5 - Plan de soporte mensual y argumentacion de valor', formData.supportPlan);
    addSection('Parte 5 - Accion de upsell durante implementacion', formData.upsellAction);

    // Footer final
    addFooter(currentPageNumber);

    // Guardar
    doc.save('prueba_implementador.pdf');
  };

  if (!isClient) {
    return (
      <div className="space-y-8">
        <div className="bg-gradient-to-br from-white via-blue-50/30 to-indigo-50/20 rounded-2xl shadow-lg border border-blue-100/50 p-8 backdrop-blur-sm">
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            <span className="ml-3 text-gray-600">Cargando formulario...</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="bg-gradient-to-br from-white via-blue-50/30 to-indigo-50/20 rounded-2xl shadow-lg border border-blue-100/50 p-8 backdrop-blur-sm">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center">
            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-800">Información del Candidato</h2>
        </div>
        <div>
          <label htmlFor="candidateName" className="block text-sm font-semibold text-gray-800 mb-3">
            Nombre completo:
          </label>
          <input
            type="text"
            id="candidateName"
            value={formData.candidateName}
            onChange={(e) => handleInputChange('candidateName', e.target.value)}
            placeholder="Tu nombre completo"
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-white/80 backdrop-blur-sm hover:shadow-md"
          />
        </div>
      </div>

      <div className="bg-gradient-to-br from-white via-emerald-50/30 to-teal-50/20 rounded-2xl shadow-lg border border-emerald-100/50 p-8 backdrop-blur-sm">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-8 h-8 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-lg flex items-center justify-center">
            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-800">Parte 1 – Caso Constructora con IA, Calificación y Handoff</h2>
        </div>
        <div className="space-y-4">
          <div>
            <label htmlFor="systemPrompt" className="block text-sm font-semibold text-gray-800 mb-3">
              1. System prompt para la IA (objetivo, datos a capturar, reglas de clasificación, criterios de handoff, salida JSON):
            </label>
            <textarea
              id="systemPrompt"
              value={formData.systemPrompt}
              onChange={(e) => handleInputChange('systemPrompt', e.target.value)}
              placeholder="Escribe aquí tu system prompt"
              rows={4}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-white/80 backdrop-blur-sm hover:shadow-md resize-vertical"
            />
          </div>
          <div>
            <label htmlFor="flowDescription" className="block text-sm font-semibold text-gray-800 mb-3">
              2. Explicación de configuración del flujo en AchieveApex (invocar IA, evaluar respuesta, crear negocio, handoff humano):
            </label>
            <textarea
              id="flowDescription"
              value={formData.flowDescription}
              onChange={(e) => handleInputChange('flowDescription', e.target.value)}
              placeholder="Describe aquí cómo configurarías el flujo"
              rows={4}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-white/80 backdrop-blur-sm hover:shadow-md resize-vertical"
            />
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-br from-white via-orange-50/30 to-amber-50/20 rounded-2xl shadow-lg border border-orange-100/50 p-8 backdrop-blur-sm">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-8 h-8 bg-gradient-to-r from-orange-500 to-amber-600 rounded-lg flex items-center justify-center">
            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-800">Parte 2 – Integración con API de Clima</h2>
        </div>
        <div className="space-y-4">
          <div>
            <label htmlFor="apiEndpoint" className="block text-sm font-semibold text-gray-800 mb-3">
              1. API pública de clima seleccionada – Endpoint:
            </label>
            <input
              type="text"
              id="apiEndpoint"
              value={formData.apiEndpoint}
              onChange={(e) => handleInputChange('apiEndpoint', e.target.value)}
              placeholder="Endpoint API"
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-white/80 backdrop-blur-sm hover:shadow-md"
            />
          </div>
          <div>
            <label htmlFor="apiParams" className="block text-sm font-semibold text-gray-800 mb-3">
              Parámetros que enviarías:
            </label>
            <input
              type="text"
              id="apiParams"
              value={formData.apiParams}
              onChange={(e) => handleInputChange('apiParams', e.target.value)}
              placeholder="Parámetros necesarios (ciudad, fecha, clave API…)"
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-white/80 backdrop-blur-sm hover:shadow-md"
            />
          </div>
          <div>
            <label htmlFor="apiErrors" className="block text-sm font-semibold text-gray-800 mb-3">
              2. Manejo de errores (ciudad no encontrada, API caída, etc.):
            </label>
            <textarea
              id="apiErrors"
              value={formData.apiErrors}
              onChange={(e) => handleInputChange('apiErrors', e.target.value)}
              placeholder="Explica aquí cómo gestionarías los errores"
              rows={4}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-white/80 backdrop-blur-sm hover:shadow-md resize-vertical"
            />
          </div>
          <div>
            <label htmlFor="apiMessage" className="block text-sm font-semibold text-gray-800 mb-3">
              3. Ejemplo de mensaje final al usuario:
            </label>
            <textarea
              id="apiMessage"
              value={formData.apiMessage}
              onChange={(e) => handleInputChange('apiMessage', e.target.value)}
              placeholder="Escribe aquí un ejemplo de respuesta al usuario"
              rows={4}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-white/80 backdrop-blur-sm hover:shadow-md resize-vertical"
            />
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-br from-white via-purple-50/30 to-violet-50/20 rounded-2xl shadow-lg border border-purple-100/50 p-8 backdrop-blur-sm">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-violet-600 rounded-lg flex items-center justify-center">
            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-800">Parte 3 – CRM</h2>
        </div>
        <div className="space-y-4">
          <div>
            <label htmlFor="crmDiff" className="block text-sm font-semibold text-gray-800 mb-3">
              1. Diferencia entre Contacto, Compañía y Negocio (deal):
            </label>
            <textarea
              id="crmDiff"
              value={formData.crmDiff}
              onChange={(e) => handleInputChange('crmDiff', e.target.value)}
              placeholder="Explica aquí la diferencia"
              rows={4}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-white/80 backdrop-blur-sm hover:shadow-md resize-vertical"
            />
          </div>
          <div>
            <label htmlFor="crmFields" className="block text-sm font-semibold text-gray-800 mb-3">
              2. Campos mínimos en un negocio y justificación:
            </label>
            <textarea
              id="crmFields"
              value={formData.crmFields}
              onChange={(e) => handleInputChange('crmFields', e.target.value)}
              placeholder="Lista de campos y por qué son necesarios"
              rows={4}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-white/80 backdrop-blur-sm hover:shadow-md resize-vertical"
            />
          </div>
          <div>
            <label htmlFor="crmStages" className="block text-sm font-semibold text-gray-800 mb-3">
              3. Tres etapas para un pipeline de ventas de una constructora y los criterios para pasar de una a otra:
            </label>
            <textarea
              id="crmStages"
              value={formData.crmStages}
              onChange={(e) => handleInputChange('crmStages', e.target.value)}
              placeholder="Describe las etapas y sus criterios"
              rows={4}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-white/80 backdrop-blur-sm hover:shadow-md resize-vertical"
            />
          </div>
          <div>
            <label htmlFor="crmActivities" className="block text-sm font-semibold text-gray-800 mb-3">
              4. Actividades en el timeline y por qué es importante siempre tener un próximo paso:
            </label>
            <textarea
              id="crmActivities"
              value={formData.crmActivities}
              onChange={(e) => handleInputChange('crmActivities', e.target.value)}
              placeholder="Explica qué actividades registrarías y la importancia"
              rows={4}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-white/80 backdrop-blur-sm hover:shadow-md resize-vertical"
            />
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-br from-white via-green-50/30 to-emerald-50/20 rounded-2xl shadow-lg border border-green-100/50 p-8 backdrop-blur-sm">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-emerald-600 rounded-lg flex items-center justify-center">
            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-800">Parte 4 – Meta Business / WhatsApp Business Platform</h2>
        </div>
        <div className="space-y-4">
          <div>
            <label htmlFor="wabaDiff" className="block text-sm font-semibold text-gray-800 mb-3">
              1. Diferencia entre WABA y Phone Number ID; Ventana de 24 horas vs Plantillas:
            </label>
            <textarea
              id="wabaDiff"
              value={formData.wabaDiff}
              onChange={(e) => handleInputChange('wabaDiff', e.target.value)}
              placeholder="Explica aquí"
              rows={4}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-white/80 backdrop-blur-sm hover:shadow-md resize-vertical"
            />
          </div>
          <div>
            <label htmlFor="templateCategories" className="block text-sm font-semibold text-gray-800 mb-3">
              2. Categorías de plantillas de WhatsApp y ejemplos:
            </label>
            <textarea
              id="templateCategories"
              value={formData.templateCategories}
              onChange={(e) => handleInputChange('templateCategories', e.target.value)}
              placeholder="Marketing, utilidad, autenticación, etc."
              rows={4}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-white/80 backdrop-blur-sm hover:shadow-md resize-vertical"
            />
          </div>
          <div>
            <label htmlFor="metaSteps" className="block text-sm font-semibold text-gray-800 mb-3">
              3. Pasos para verificar el negocio y conectar un número (Embedded Signup):
            </label>
            <textarea
              id="metaSteps"
              value={formData.metaSteps}
              onChange={(e) => handleInputChange('metaSteps', e.target.value)}
              placeholder="Explica aquí los pasos"
              rows={4}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-white/80 backdrop-blur-sm hover:shadow-md resize-vertical"
            />
          </div>
          <div>
            <label htmlFor="adMessages" className="block text-sm font-semibold text-gray-800 mb-3">
              4. Identificar mensajes provenientes de anuncios de Meta y guardar en CRM:
            </label>
            <textarea
              id="adMessages"
              value={formData.adMessages}
              onChange={(e) => handleInputChange('adMessages', e.target.value)}
              placeholder="Describe tu estrategia"
              rows={4}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-white/80 backdrop-blur-sm hover:shadow-md resize-vertical"
            />
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-br from-white via-rose-50/30 to-pink-50/20 rounded-2xl shadow-lg border border-rose-100/50 p-8 backdrop-blur-sm">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-8 h-8 bg-gradient-to-r from-rose-500 to-pink-600 rounded-lg flex items-center justify-center">
            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-800">Parte 5 – Organización, Cierre de Implementaciones y Perfil Comercial</h2>
        </div>
        <div className="space-y-4">
          <div>
            <label htmlFor="implementationPlan" className="block text-sm font-semibold text-gray-800 mb-3">
              1. Plan de implementación (hitos) y checklist de cierre:
            </label>
            <textarea
              id="implementationPlan"
              value={formData.implementationPlan}
              onChange={(e) => handleInputChange('implementationPlan', e.target.value)}
              placeholder="Describe tu plan y checklist"
              rows={4}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-white/80 backdrop-blur-sm hover:shadow-md resize-vertical"
            />
          </div>
          <div>
            <label htmlFor="goLiveMessage" className="block text-sm font-semibold text-gray-800 mb-3">
              2. Mensaje breve para confirmar Go-Live y soporte:
            </label>
            <textarea
              id="goLiveMessage"
              value={formData.goLiveMessage}
              onChange={(e) => handleInputChange('goLiveMessage', e.target.value)}
              placeholder="Escribe tu mensaje"
              rows={4}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-white/80 backdrop-blur-sm hover:shadow-md resize-vertical"
            />
          </div>
          <div>
            <label htmlFor="supportPlan" className="block text-sm font-semibold text-gray-800 mb-3">
              3. Plan de soporte mensual (Esencial, Pro, Growth) y argumentación de valor:
            </label>
            <textarea
              id="supportPlan"
              value={formData.supportPlan}
              onChange={(e) => handleInputChange('supportPlan', e.target.value)}
              placeholder="Describe cada nivel y cómo venderlo"
              rows={4}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-white/80 backdrop-blur-sm hover:shadow-md resize-vertical"
            />
          </div>
          <div>
            <label htmlFor="upsellAction" className="block text-sm font-semibold text-gray-800 mb-3">
              4. Acción concreta durante la implementación para detectar upsell:
            </label>
            <textarea
              id="upsellAction"
              value={formData.upsellAction}
              onChange={(e) => handleInputChange('upsellAction', e.target.value)}
              placeholder="Describe tu acción de upsell"
              rows={4}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-white/80 backdrop-blur-sm hover:shadow-md resize-vertical"
            />
          </div>
        </div>
      </div>

      <div className="text-center">
        <button
          onClick={generatePDF}
          className="bg-gradient-to-r from-blue-600 to-indigo-700 hover:from-blue-700 hover:to-indigo-800 text-white font-semibold py-4 px-8 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-200 flex items-center gap-3"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          Generar PDF
        </button>
      </div>
    </div>
  );
}