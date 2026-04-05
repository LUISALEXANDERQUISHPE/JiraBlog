'use client';

import { Navbar } from '@/components/navbar';
import { Hero } from '@/components/hero';
import { Section } from '@/components/section';
import { FeatureCard } from '@/components/feature-card';
import { PricingCard } from '@/components/pricing-card';
import { VideoSection } from '@/components/video-section';
import { Footer } from '@/components/footer';

const navigationLinks = [
  { label: 'Introducción', href: '#introduction' },
  { label: 'Dominio', href: '#learning' },
  { label: 'Funcionalidades', href: '#features' },
  { label: 'Colaboración', href: '#collaboration' },
  { label: 'Integración', href: '#integration' },
  { label: 'Aplicaciones', href: '#applications' },
  { label: 'Costo', href: '#pricing' },
  { label: 'Videos', href: '#videos' },
];

const features = [
  {
    icon: '',
    title: 'Planificación',
    description: 'Plantillas expertas (Scrum, Kanban, marketing, etc.), desglose automático de proyectos grandes en tareas accionables, asignación automática con Rovo AI, priorización de trabajo de alto impacto, conexión con objetivos estratégicos y vista panorámica que une datos de Confluence, Figma y terceros.',
  },
  {
    icon: ' ',
    title: 'Seguimiento y ejecución',
    description: 'Tableros Kanban, listas, timelines, calendarios y resúmenes; seguimiento de progreso en tiempo real; gestión de dependencias entre iniciativas; automatizaciones con Rovo AI (recordatorios, movimiento automático de issues, actualizaciones de estado); integración de actualizaciones desde herramientas externas (Slack, Gmail, Figma)',
  },
  {
    icon: '',
    title: 'Colaboración',
    description: 'Formularios para solicitudes externas, compartición de recursos (calendarios, anuncios), flujos de trabajo automatizados y conexión entre equipos de ingeniería, producto y marketing.',
  },
  {
    icon: '',
    title: 'Reportes e insights',
    description: 'Informes listos para usar, Rovo AI que genera insights accionables a partir del historial, seguimiento de progreso hacia objetivos, gráficos de burndown, métricas de tiempo de ciclo, capacidad de equipo y detección proactiva de riesgos y tendencias.',
  },
  {
    icon: '',
    title: 'IA (Rovo AI)',
    description: 'Asignación inteligente de tareas, generación de planes, resúmenes de comentarios, identificación de riesgos/oportunidades y automatizaciones personalizadas sin código.',
  },
  {
    icon: '',
    title: 'Personalización y administración',
    description: 'Campos, flujos de trabajo y pantallas 100 % personalizables; permisos granulares; APIs ricas; controles de privacidad, SAML/SSO y cumplimiento normativo.',
  },
  {
    icon: '',
    title: 'Otras',
    description: 'Más de 3000 integraciones vía Marketplace, soporte para múltiples proyectos ilimitados, metas y formularios (en planes superiores).',
  },
];

const useCases = [
  { icon: '💻', title: 'Desarrollo de Software', description: 'Scrum/Kanban, CI/CD y bug tracking. Organiza sprints, gestiona releases y automatiza pruebas integradas en el flujo de trabajo.' },
  { icon: '📢', title: 'Marketing', description: 'Campañas y calendarios de contenido. Planifica lanzamientos, coordina entre equipos y trackea ROI en tiempo real.' },
  { icon: '🛠️', title: 'IT y Operaciones', description: 'Gestión de incidentes y service desk. Prioriza tickets, escalada automática y SLA integrados para máxima disponibilidad.' },
  { icon: '🎯', title: 'Equipos de Producto', description: 'Roadmaps y priorización. Alinea features con objetivos estratégicos, valida con stakeholders y comunica progreso.' },
  { icon: '🔗', title: 'Proyectos Transversales', description: 'Gestión de dependencias entre departamentos. Visibilidad cruzada, sincronización de hitos y resolución de bloqueos.' },
  { icon: '📊', title: 'Empresas Grandes', description: 'Planificación a escala con analytics. Portfolio management, consolidación de reportes y decisiones basadas en datos en tiempo real.' },
];

const pricingPlans = [
  {
    name: 'Free',
    price: '$0',
    description: 'Para startups pequeñas y equipos que experimentan',
    features: [
      'Hasta 10 usuarios',
      '2 GB almacenamiento',
      'Proyectos/tareas ilimitadas',
      'Vistas básicas (Kanban, lista)',
      '100 automatizaciones/mes',
      'Soporte comunidad'
    ],
    cta: 'Empezar Gratis',
  },
  {
    name: 'Standard',
    price: 'Desde $8-10/user/mes',
    description: 'Para equipos en crecimiento con necesidades colaborativas',
    features: [
      'Hasta 100,000 usuarios',
      '250 GB almacenamiento',
      'Rovo AI básico',
      'Automatizaciones ilimitadas (~1,700/mes)',
      'Colaboración externa segura',
      'Soporte regional',
      'Facturación flexible',
    ],
    cta: 'Prueba 14 días',
    highlighted: true,
  },
  {
    name: 'Premium',
    price: 'Desde $15-18/user/mes',
    description: 'Para empresas con procesos complejos y múltiples equipos',
    features: [
      'Almacenamiento ilimitado',
      'Planificación avanzada cross-team',
      'Automatizaciones por usuario (1,000/mes)',
      'Procesos de aprobación avanzados',
      'Rovo AI completo',
      'Soporte 24/7',
      'SLA 99.9%'
    ],
    cta: 'Contactar Ventas',
  },
  {
    name: 'Enterprise',
    price: 'Personalizado',
    description: 'Para grandes corporaciones con necesidades específicas',
    features: [
      'Múltiples sitios (hasta 150)',
      'Analytics/Data Lake avanzado',
      'Automatizaciones ilimitadas',
      'Seguridad Enterprise (SCIM, múltiples IdP)',
      'Insights predictivos con IA',
      'Soporte premium con teléfono dedicado',
      'SLA 99.95%'
    ],
    cta: 'Contactar Sales',
  },
];

const videos = [
  {
    id: '1',
    title: 'Jira Beginners Guide - Getting Started',
    youtubeId: 'DYDmBoV99Xg',
  },
  {
    id: '2',
    title: 'Jira Advanced Features & Best Practices',
    youtubeId: 'fIHFcMy-Azo',
  },
  {
    id: '3',
    title: 'Rovo AI - Inteligencia Artificial en Jira',
    youtubeId: 'Gsd5V30kNsc',
  },
  {
    id: '4',
    title: 'Integraciones y Automatizaciones en Jira',
    youtubeId: 'WHtarE7rPVw',
  },
];

export default function Home() {
  const handleCTA = () => {
    const element = document.querySelector('#pricing');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <main className="w-full">
      <Navbar toolName="DevTools" links={navigationLinks} />

      <Hero
        title="Jira"
        description="Gestión de proyectos a otro nivel con Jira: Planifica, rastrea y entrega proyectos con eficiencia y colaboración sin igual."
      />

      <Section
        id="introduction"
        title="Introducción"
       description1="Jira es una herramienta de gestión de proyectos y seguimiento de issues desarrollada por Atlassian, diseñada para equipos que necesitan planificar, rastrear y entregar trabajo de forma eficiente, especialmente en entornos ágiles y de desarrollo de software. Originalmente creada para equipos de ingeniería, ha evolucionado para adaptarse a marketing, IT, operaciones y cualquier equipo que gestione proyectos complejos. En la era de la IA, Jira incorpora agentes inteligentes (como Rovo AI) que automatizan tareas repetitivas, generan resúmenes y ayudan a tomar decisiones basadas en datos en tiempo real. Es una plataforma flexible que transforma ideas en entregables concretos, conectando trabajo individual con objetivos estratégicos de la organización."
        description2="Jira permite a los equipos colaborar en un solo espacio unificado, integrando herramientas como Confluence para documentación, Bitbucket o GitHub para código, y miles de aplicaciones third-party. Su enfoque está en la visibilidad total del progreso: desde backlogs hasta lanzamientos, pasando por dependencias entre equipos. Atlassian la posiciona como líder en gestión colaborativa del trabajo según informes como el Gartner Magic Quadrant 2025, destacando su capacidad para unir humanos e IA en flujos de trabajo escalables. No es solo un gestor de tareas: es una plataforma que reduce el trabajo administrativo para que los equipos se centren en el impacto real."
        description3="Sus beneficios principales incluyen la automatización de procesos, la visibilidad en tiempo real del estado de los proyectos y la escalabilidad para equipos de cualquier tamaño. Jira soporta metodologías ágiles (Scrum, Kanban), waterfall y híbridas, y se adapta a empresas desde startups hasta corporaciones globales. Con actualizaciones constantes en la nube, ofrece controles de seguridad avanzados, cumplimiento normativo y residencia de datos, convirtiéndola en una solución robusta para entornos regulados."
      />

      <Section
        id="learning"
        title="Curva de aprendizaje"
        description1="Jira es intuitiva para usuarios con experiencia previa en herramientas de project management o metodologías ágiles: la interfaz de tableros Kanban, listas y timelines resulta familiar y visual desde el primer uso. Crear issues básicos, asignar tareas o mover tarjetas en un tablero es sencillo y rápido, especialmente con plantillas predefinidas y el asistente de IA que sugiere configuraciones. Muchos usuarios destacan que, una vez superada la fase inicial, la herramienta acelera significativamente el trabajo diario gracias a atajos de teclado, vistas personalizables y actualizaciones en tiempo real desde Slack o email.
        Sin embargo, la curva de aprendizaje es pronunciada para usuarios nuevos o equipos sin experiencia en herramientas complejas. La configuración avanzada de flujos de trabajo (workflows), campos personalizados, permisos granulares y automatizaciones puede resultar abrumadora al principio; requiere tiempo para dominar JQL (el lenguaje de consulta propio de Jira) y las opciones de reportes. La interfaz, aunque poderosa, puede sentirse “clunky” o sobrecargada con tantas opciones, lo que genera frustración inicial en usuarios no técnicos. La recomendación general es empezar con proyectos simples y usar la documentación oficial o trainings de Atlassian para suavizar la transición."
      >

        <p className="text-xs sm:text-base text-muted-foreground max-w-2xl mx-auto leading-relaxed text-pretty font-light text-justify">

        </p>
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <div className="px-3 py-1 bg-accent bg-linear-to-r from-blue-800 to-cyan-400 bg-clip-text text-transparent rounded-full text-sm font-medium">
              Básico
            </div>
            <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
              <div className="h-full w-1/3 bg-linear-to-r from-blue-800 to-cyan-400 rounded-full" />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="px-3 py-1 bg-accent bg-linear-to-r from-blue-800 to-cyan-400 bg-clip-text text-transparent rounded-full text-sm font-medium">
              Intermedio
            </div>
            <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
              <div className="h-full w-2/3 bg-linear-to-r from-blue-800 to-cyan-400 rounded-full" />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="px-3 py-1 bg-accent bg-linear-to-r from-blue-800 to-cyan-400 bg-clip-text text-transparent rounded-full text-sm font-medium">
              Avanzado
            </div>
            <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
              <div className="h-full w-full bg-linear-to-r from-blue-800 to-cyan-400 rounded-full" />
            </div>
          </div>
        </div>
      </Section>

      <Section id="features" title="Funcionalidades">

        <p className="text-xs sm:text-base text-muted-foreground max-w-2xl leading-relaxed text-pretty font-light text-left mb-8">
          Jira ofrece un conjunto muy completo de funcionalidades agrupadas en categorías clave:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <FeatureCard key={index} {...feature} />
          ))}
        </div>
      </Section>

      <Section
        id="collaboration"
        title="Entornos colaborativos"
        description1="Jira está diseñado para la colaboración en tiempo real y asíncrona. Los equipos pueden etiquetar compañeros (@menciones), comentar en issues con notificaciones instantáneas y ver cambios en vivo en tableros compartidos. La integración nativa con Confluence permite incrustar issues, roadmaps y gráficos directamente en páginas de documentación. Rovo AI facilita resúmenes automáticos de discusiones y actualizaciones de estado para mantener a todos alineados sin reuniones constantes."
        variant="image-text"
        image="/Backlog.gif"
        imageClassName="w-full h-full object-cover"
      />

      <Section
        id="integration"
        title="Integración"
        description1="Jira se integra con más de 3000 apps del Atlassian Marketplace y herramientas nativas. Categorías principales:"
        variant="image-text-reverse"
        image="/integration.png"
        imageClassName="w-full h-full object-cover"
      />

      <Section id="applications" title="Aplicaciones (Casos de Uso)">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {useCases.map((useCase, index) => (
            <FeatureCard key={index} {...useCase} />
          ))}
        </div>
      </Section>

      <Section id="pricing" title="Costo">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pricingPlans.map((plan, index) => (
            <PricingCard key={index} {...plan} />
          ))}
        </div>
      </Section>

      <VideoSection videos={videos} />

      <Footer toolName="Wallend" year={new Date().getFullYear()} />
    </main>
  );
}
