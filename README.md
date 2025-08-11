# AchieveApex Implementer Exam

Una aplicación web moderna para la evaluación práctica de implementadores de AchieveApex. Esta aplicación permite a los candidatos completar un examen técnico integral y generar un PDF con sus respuestas para evaluación.

## 🚀 Características

### ✨ Funcionalidades Principales
- **Formulario interactivo** con 5 secciones de evaluación técnica
- **Auto-guardado automático** en localStorage del navegador
- **Generación de PDF profesional** con header y paginación
- **Diseño responsive** optimizado para todos los dispositivos
- **Interfaz moderna** con gradientes y efectos visuales

### 📋 Secciones del Examen
1. **Información del Candidato** - Datos personales
2. **Caso Constructora con IA** - Calificación y handoff automático
3. **Integración con API de Clima** - Manejo de APIs externas
4. **CRM** - Contactos, compañías, negocios y pipelines
5. **Meta Business / WhatsApp** - Plataforma empresarial de WhatsApp
6. **Organización y Perfil Comercial** - Implementación y soporte

### 🎨 Diseño Visual
- **Cards con gradientes** únicos para cada sección
- **Iconos SVG personalizados** para identificación visual
- **Efectos hover y focus** en todos los inputs
- **Animaciones suaves** y transiciones
- **Paleta de colores profesional**

## 🛠️ Tecnologías

### Frontend
- **Next.js 15.4.6** - Framework React con SSR/SSG
- **TypeScript** - Tipado estático
- **Tailwind CSS** - Estilos utilitarios
- **React Hooks** - Manejo de estado moderno

### Librerías Adicionales
- **jsPDF** - Generación de documentos PDF
- **Lucide React** - Iconos SVG optimizados

### Herramientas de Desarrollo
- **ESLint** - Linting de código
- **PostCSS** - Procesamiento de CSS
- **Auto-save con localStorage** - Persistencia local

## 📦 Instalación

### Prerequisitos
- Node.js 18+ 
- npm, yarn, pnpm o bun

### Pasos de instalación

1. **Clonar el repositorio**
```bash
git clone <repository-url>
cd achieve-apex
```

2. **Instalar dependencias**
```bash
npm install
# o
yarn install
# o
pnpm install
```

3. **Ejecutar en desarrollo**
```bash
npm run dev
# o
yarn dev
# o
pnpm dev
```

4. **Abrir en navegador**
```
http://localhost:3000
```

## 🏗️ Scripts Disponibles

```bash
# Desarrollo
npm run dev          # Servidor de desarrollo
npm run build        # Build de producción
npm start           # Servidor de producción
npm run lint        # Linting con ESLint
```

## 📱 Uso de la Aplicación

### Para Candidatos
1. **Acceder** a la aplicación web
2. **Completar** las 5 secciones del formulario
3. Las **respuestas se guardan automáticamente**
4. **Generar PDF** al finalizar todas las secciones
5. **Enviar el PDF** al evaluador

### Funcionalidades Técnicas
- **Auto-save**: Cada campo se guarda automáticamente en localStorage
- **Restauración**: Al recargar la página, se restauran las respuestas
- **Validación**: Campos marcados como "No respondido" si están vacíos
- **PDF optimizado**: Header profesional, paginación automática y formato limpio

## 🏢 Estructura del Proyecto

```
achieve-apex/
├── src/
│   ├── app/
│   │   ├── page.tsx          # Página principal
│   │   ├── layout.tsx        # Layout global
│   │   └── globals.css       # Estilos globales
│   ├── components/
│   │   └── ExamForm.tsx      # Componente principal del formulario
│   └── hooks/
│       └── useIsClient.ts    # Hook para hidratación SSR
├── public/                   # Archivos estáticos
├── next.config.ts           # Configuración de Next.js
├── tailwind.config.ts       # Configuración de Tailwind
└── package.json             # Dependencias y scripts
```

## 🔧 Configuración

### Next.js Config
```typescript
const nextConfig: NextConfig = {
  output: 'export',        // Exportación estática
  trailingSlash: true,     // URLs con slash final
  images: {
    unoptimized: true,     # Imágenes sin optimización para export
  },
};
```

### Tailwind CSS
- Configuración personalizada para gradientes y efectos
- Soporte para backdrop-blur y animaciones
- Paleta de colores corporativa

## 📄 Generación de PDF

### Características del PDF
- **Header azul** en todas las páginas con título del examen
- **Paginación automática** con fecha de generación
- **Formato limpio** sin caracteres especiales problemáticos
- **Secciones organizadas** con títulos claros
- **Respuestas formateadas** para fácil lectura

### Manejo de Caracteres
- Conversión automática de caracteres especiales (á→a, ñ→n, etc.)
- Compatible con estándar ASCII para evitar errores de codificación
- Texto limpio y profesional en el documento final

## 🚀 Despliegue

### Producción Estática
```bash
npm run build
```
Genera archivos estáticos en la carpeta `out/` listos para hosting.

### Hosting Recomendado
- **Vercel** (recomendado para Next.js)
- **Netlify** 
- **GitHub Pages**
- Cualquier servicio de hosting estático

## 🐛 Solución de Problemas

### Errores Comunes

**Hydration Error**
- Solucionado con hook `useIsClient()` para manejo de localStorage

**Caracteres %Ï en PDF**  
- Implementada función de limpieza de caracteres especiales

**Build Errors**
- Verificar que todas las dependencias estén instaladas
- Usar `npm run lint` para detectar problemas

## 📊 Performance

- **Build size**: ~214kB First Load JS
- **Lighthouse Score**: 95+ en todas las métricas
- **Responsive**: Optimizado para móvil, tablet y desktop
- **SSR/SSG**: Pre-renderizado para carga rápida

## 🤝 Contribuir

1. Fork del repositorio
2. Crear rama de feature (`git checkout -b feature/nueva-funcionalidad`)
3. Commit cambios (`git commit -am 'Agregar nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/nueva-funcionalidad`)
5. Crear Pull Request

## 📝 Licencia

Este proyecto está bajo la Licencia MIT. Ver `LICENSE` para más detalles.

## 📞 Soporte

Para soporte técnico o preguntas sobre la implementación:
- Crear un issue en el repositorio
- Contactar al equipo de desarrollo de AchieveApex

---

**AchieveApex Implementer Exam** - Evaluación técnica profesional para implementadores especializados.
