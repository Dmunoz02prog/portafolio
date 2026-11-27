import { AfterViewInit, Component, OnInit, computed, signal } from '@angular/core';
import { AiPlannerComponent } from './components/ai-planner/ai-planner';

type Lang = 'es' | 'en';
type Theme = 'dark' | 'light';


const TRANSLATIONS: Record<Lang, any> = {
  es: {
    nav: {
      inicio: 'Inicio', sobreMi: 'Sobre mí', tecnologias: 'Tecnologías', experiencia: 'Experiencia',
      planificaIa: 'Planifica IA', contacto: 'Contacto', 
      // proyectos: 'Proyectos',
      toLight: 'Cambiar a modo claro', toDark: 'Cambiar a modo oscuro',
    },
    hero: {
      role: 'Ingeniero en Informática', tagline: 'Desarrollador Full Stack',
      about: 'Desarrollo Full Stack, análisis de datos y control de gestión orientados a optimizar procesos mediante soluciones tecnológicas.',
      ctaContact: 'Contactar', ctaCv: 'Ver CV', ctaExperience: 'Ver experiencia',
      status: 'Disponible para nuevos desafíos',
    },
    about: {
      eyebrow: '// sobre-mi', title: '$ cat sobre-mi.md',
      text1: 'Ingeniero Informático con experiencia en desarrollo Full Stack, análisis de datos y control de gestión, orientado a la optimización de procesos mediante soluciones tecnológicas. He participado en el desarrollo de aplicaciones web, la elaboración y análisis de reportes operacionales y la gestión de información para apoyar la toma de decisiones. Además, he desarrollado habilidades en el diseño de prompts para aprovechar herramientas de inteligencia artificial e integrarlas en soluciones innovadoras.',
      text2: 'Formado en INACAP: Analista Programador (Osorno, 2020–2022) e Ingeniería en Informática (Valparaíso, 2022–2024).',
    },
    skills: {
      eyebrow: '// tecnologías', title: '$ stack --list',
      groupLang: 'Lenguajes & control de versiones', groupOffice: 'Ofimática & análisis', groupSoft: 'Habilidades blandas',
      soft: ['Comunicación asertiva', 'Resolución de problemas', 'Aprendizaje rápido', 'Trabajo en equipo', 'Disposición'],
    },
    experience: {
      eyebrow: '// experiencia', title: '$ git log --oneline --stat',
      workmateRole: 'Ingeniero de Gestión', workmateCompany: '@ Workmate', workmateDate: 'abr 2026 — jun 2026',
      workmateDesc: 'Análisis y control de información laboral de empresas contratistas, elaboración de reportes operacionales, seguimiento de dotaciones y gestión.',
      deepcodeRole: 'Desarrollador Web', deepcodeCompany: '@ DeepCode', deepcodeDate: 'feb 2024 — abr 2026',
      deepcodeDesc: 'Desarrollo de aplicaciones web con Angular (frontend) y Django (backend), incluyendo modificaciones al modelo según requerimientos y uso de Git para control de versiones.',
    },
    planner: {
      eyebrow: '// planifica-tu-idea', title: '$ ai.plan("tu-idea")',
      lead: 'Describe en pocas palabras la aplicación que te gustaría crear y te propongo un plan de acción estimado, paso a paso.',
      placeholder: 'Ej: una app para llevar el control de gastos compartidos entre amigos',
      button: 'Generar plan', buttonLoading: 'Generando…', totalLabel: 'Tiempo estimado total:',
      colStep: 'Paso', colDesc: 'Descripción', colTime: 'Tiempo',
      note: '* Estimación referencial generada localmente — aún no está conectada a una IA real.',
      steps: {
        discovery: 'Descubrimiento', discoveryDesc: 'Definir alcance, usuarios y funcionalidades clave.',
        design: 'Diseño UI/UX', designDesc: 'Wireframes y prototipo navegable.',
        backend: 'Backend', backendDesc: 'API, base de datos y lógica de negocio.',
        frontend: 'Frontend', frontendDesc: 'Interfaz conectada a la API.',
        qa: 'Pruebas y despliegue', qaDesc: 'QA, ajustes finales y publicación.',
      },
      days: 'día(s)', weeks: 'semana(s)', totalSuffix: 'semanas aprox.',
    },
    contact: {
      eyebrow: '// contacto', title: '$ contactar --diego',
      lead: '¿Buscas un desarrollador Full Stack con visión de gestión y datos? Hablemos.',
    },
    // projects: {
    //   eyebrow: '// proyectos', title: '$ ls proyectos/',
    //   text: 'Esta sección está en construcción — muy pronto vas a poder ver acá tus proyectos destacados.',
    // },
    footer: { text: '© 2026 Diego Muñoz González — hecho con Angular' },
  },
  en: {
    nav: {
      inicio: 'Home', sobreMi: 'About', tecnologias: 'Tech Stack', experiencia: 'Experience',
      planificaIa: 'Plan with AI', contacto: 'Contact', proyectos: 'Projects',
      toLight: 'Switch to light mode', toDark: 'Switch to dark mode',
    },
    hero: {
      role: 'Software Engineer', tagline: 'Full Stack Developer',
      about: 'Full Stack development, data analysis and operations management focused on optimizing processes through technology.',
      ctaContact: 'Get in touch', ctaCv: 'View résumé', ctaExperience: 'View experience',
      status: 'Open to new challenges',
    },
    about: {
      eyebrow: '// about-me', title: '$ cat about-me.md',
      text1: 'Software engineer with experience in Full Stack development, data analysis and operations management, focused on optimizing processes through technology solutions. I have worked on web applications, operational reporting and analysis, and information management to support decision-making. I have also developed skills in prompt design to leverage AI tools and integrate them into innovative solutions.',
      text2: 'Trained at INACAP: Programmer Analyst (Osorno, 2020–2022) and Computer Engineering (Valparaíso, 2022–2024).',
    },
    skills: {
      eyebrow: '// tech-stack', title: '$ stack --list',
      groupLang: 'Languages & version control', groupOffice: 'Office tools & analytics', groupSoft: 'Soft skills',
      soft: ['Assertive communication', 'Problem solving', 'Fast learner', 'Teamwork', 'Willingness'],
    },
    experience: {
      eyebrow: '// experience', title: '$ git log --oneline --stat',
      workmateRole: 'Operations Engineer', workmateCompany: '@ Workmate', workmateDate: 'Apr 2026 — Jun 2026',
      workmateDesc: 'Analysis and control of workforce data for contractor companies, operational reporting, and headcount tracking.',
      deepcodeRole: 'Web Developer', deepcodeCompany: '@ DeepCode', deepcodeDate: 'Feb 2024 — Apr 2026',
      deepcodeDesc: 'Built web applications with Angular (frontend) and Django (backend), including model changes per requirements and Git-based version control.',
    },
    planner: {
      eyebrow: '// plan-your-idea', title: '$ ai.plan("your-idea")',
      lead: 'Describe in a few words the app you would like to build, and I will sketch out an estimated step-by-step plan.',
      placeholder: 'E.g.: an app to split expenses among friends',
      button: 'Generate plan', buttonLoading: 'Generating…', totalLabel: 'Estimated total time:',
      colStep: 'Step', colDesc: 'Description', colTime: 'Time',
      note: '* Reference estimate generated locally — not yet connected to a real AI.',
      steps: {
        discovery: 'Discovery', discoveryDesc: 'Define scope, users and key features.',
        design: 'UI/UX Design', designDesc: 'Wireframes and a clickable prototype.',
        backend: 'Backend', backendDesc: 'API, database and business logic.',
        frontend: 'Frontend', frontendDesc: 'Interface wired up to the API.',
        qa: 'Testing & deployment', qaDesc: 'QA, final polish and release.',
      },
      days: 'day(s)', weeks: 'week(s)', totalSuffix: 'weeks approx.',
    },
    contact: {
      eyebrow: '// contact', title: '$ contact --diego',
      lead: 'Looking for a Full Stack developer with an eye for data and operations? Let\'s talk.',
    },
    projects: {
      eyebrow: '// projects', title: '$ ls projects/',
      text: 'This section is under construction — featured projects coming soon.',
    },
    footer: { text: '© 2026 Diego Muñoz González — built with Angular' },
  },
};

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
  imports: [AiPlannerComponent]
})
export class App implements OnInit, AfterViewInit {
  protected readonly title = 'portafolio';

  lang = signal<Lang>('es');
  theme = signal<Theme>('dark');
  t = computed(() => TRANSLATIONS[this.lang()]);

  ngOnInit(): void {
    if (typeof window === 'undefined') return;

    const savedTheme = localStorage.getItem('portafolio-theme') as Theme | null;
    const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
    this.applyTheme(savedTheme ?? (prefersLight ? 'light' : 'dark'));

    const savedLang = localStorage.getItem('portafolio-lang') as Lang | null;
    if (savedLang === 'es' || savedLang === 'en') {
      this.lang.set(savedLang);
      document.documentElement.setAttribute('lang', savedLang);
    }
  }

  ngAfterViewInit(): void {
    if (typeof window === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.15 }
    );

    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
  }

  toggleTheme(): void {
    this.applyTheme(this.theme() === 'dark' ? 'light' : 'dark');
  }

  private applyTheme(theme: Theme): void {
    this.theme.set(theme);
    if (typeof document === 'undefined') return;
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('portafolio-theme', theme);
  }

  setLang(lang: Lang): void {
    this.lang.set(lang);
    if (typeof document === 'undefined') return;
    document.documentElement.setAttribute('lang', lang);
    localStorage.setItem('portafolio-lang', lang);
  }
}