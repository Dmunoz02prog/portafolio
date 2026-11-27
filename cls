[1mdiff --git a/src/app/app.config.ts b/src/app/app.config.ts[m
[1mindex cb1270e..ac55bb6 100644[m
[1m--- a/src/app/app.config.ts[m
[1m+++ b/src/app/app.config.ts[m
[36m@@ -1,11 +1,17 @@[m
[31m-import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';[m
[32m+[m[32mimport {[m
[32m+[m[32m  ApplicationConfig,[m
[32m+[m[32m  provideBrowserGlobalErrorListeners[m
[32m+[m[32m} from '@angular/core';[m
[32m+[m
 import { provideRouter } from '@angular/router';[m
[32m+[m[32mimport { provideHttpClient } from '@angular/common/http';[m
 [m
 import { routes } from './app.routes';[m
 [m
 export const appConfig: ApplicationConfig = {[m
   providers: [[m
     provideBrowserGlobalErrorListeners(),[m
[31m-    provideRouter(routes)[m
[32m+[m[32m    provideRouter(routes),[m
[32m+[m[32m    provideHttpClient()[m
   ][m
[31m-};[m
[32m+[m[32m};[m
\ No newline at end of file[m
[1mdiff --git a/src/app/app.html b/src/app/app.html[m
[1mindex c83db2a..4fa3e49 100644[m
[1m--- a/src/app/app.html[m
[1m+++ b/src/app/app.html[m
[36m@@ -30,7 +30,7 @@[m
     <li><a href="#experiencia">{{ t().nav.experiencia }}</a></li>[m
     <li><a href="#planifica-ia">{{ t().nav.planificaIa }}</a></li>[m
     <li><a href="#contacto" class="navbar__cta">{{ t().nav.contacto }}</a></li>[m
[31m-    <li><a href="#proyectos">{{ t().nav.proyectos }}</a></li>[m
[32m+[m[32m    <!-- <li><a href="#proyectos">{{ t().nav.proyectos }}</a></li> -->[m
   </ul>[m
 </nav>[m
 [m
[36m@@ -149,13 +149,13 @@[m
   </div>[m
 </section>[m
 [m
[31m-<section id="proyectos" class="projects reveal">[m
[32m+[m[32m<!-- <section id="proyectos" class="projects reveal">[m
   <p class="section__eyebrow">{{ t().projects.eyebrow }}</p>[m
   <h2 class="section__title">{{ t().projects.title }}</h2>[m
   <div class="projects__empty">[m
     <p>{{ t().projects.text }}</p>[m
   </div>[m
[31m-</section>[m
[32m+[m[32m</section> -->[m
 [m
 <footer class="footer">[m
   <p>{{ t().footer.text }}</p>[m
[1mdiff --git a/src/app/app.ts b/src/app/app.ts[m
[1mindex 546b7c3..fba316f 100644[m
[1m--- a/src/app/app.ts[m
[1m+++ b/src/app/app.ts[m
[36m@@ -9,7 +9,8 @@[m [mconst TRANSLATIONS: Record<Lang, any> = {[m
   es: {[m
     nav: {[m
       inicio: 'Inicio', sobreMi: 'Sobre mí', tecnologias: 'Tecnologías', experiencia: 'Experiencia',[m
[31m-      planificaIa: 'Planifica IA', contacto: 'Contacto', proyectos: 'Proyectos',[m
[32m+[m[32m      planificaIa: 'Planifica IA', contacto: 'Contacto',[m[41m [m
[32m+[m[32m      // proyectos: 'Proyectos',[m
       toLight: 'Cambiar a modo claro', toDark: 'Cambiar a modo oscuro',[m
     },[m
     hero: {[m
[36m@@ -55,10 +56,10 @@[m [mconst TRANSLATIONS: Record<Lang, any> = {[m
       eyebrow: '// contacto', title: '$ contactar --diego',[m
       lead: '¿Buscas un desarrollador Full Stack con visión de gestión y datos? Hablemos.',[m
     },[m
[31m-    projects: {[m
[31m-      eyebrow: '// proyectos', title: '$ ls proyectos/',[m
[31m-      text: 'Esta sección está en construcción — muy pronto vas a poder ver acá tus proyectos destacados.',[m
[31m-    },[m
[32m+[m[32m    // projects: {[m
[32m+[m[32m    //   eyebrow: '// proyectos', title: '$ ls proyectos/',[m
[32m+[m[32m    //   text: 'Esta sección está en construcción — muy pronto vas a poder ver acá tus proyectos destacados.',[m
[32m+[m[32m    // },[m
     footer: { text: '© 2026 Diego Muñoz González — hecho con Angular' },[m
   },[m
   en: {[m
[1mdiff --git a/src/app/components/ai-planner/ai-planner.css b/src/app/components/ai-planner/ai-planner.css[m
[1mindex 63e39b1..d618e1a 100644[m
[1m--- a/src/app/components/ai-planner/ai-planner.css[m
[1m+++ b/src/app/components/ai-planner/ai-planner.css[m
[36m@@ -1,4 +1,8 @@[m
[31m-.ai-planner__lead { color: var(--color-text-muted); max-width: 60ch; margin-bottom: 32px; }[m
[32m+[m[32m.ai-planner__lead {[m
[32m+[m[32m  color: var(--color-text-muted);[m
[32m+[m[32m  max-width: 60ch;[m
[32m+[m[32m  margin-bottom: 32px;[m
[32m+[m[32m}[m
 [m
 .ai-planner__form {[m
   display: flex;[m
[36m@@ -8,6 +12,7 @@[m
   width: 100%;[m
   max-width: 720px;[m
 }[m
[32m+[m
 .ai-planner__input {[m
   width: 100%;[m
   min-height: 90px;[m
[36m@@ -21,17 +26,30 @@[m
   font-size: 0.95rem;[m
   transition: background-color 0.3s ease, border-color 0.15s ease;[m
 }[m
[32m+[m
 .ai-planner__input:focus {[m
   outline: none;[m
   border-color: var(--color-accent);[m
 }[m
[32m+[m
 .ai-planner__form .btn {[m
   align-self: center;[m
 }[m
 [m
[31m-.ai-planner__result { margin-top: 40px; }[m
[31m-.ai-planner__total { font-family: var(--font-mono); color: var(--color-accent); margin-bottom: 16px; }[m
[31m-.ai-planner__total-label { color: var(--color-text-muted); margin-right: 8px; }[m
[32m+[m[32m.ai-planner__result {[m
[32m+[m[32m  margin-top: 40px;[m
[32m+[m[32m}[m
[32m+[m
[32m+[m[32m.ai-planner__total {[m
[32m+[m[32m  font-family: var(--font-mono);[m
[32m+[m[32m  color: var(--color-accent);[m
[32m+[m[32m  margin-bottom: 16px;[m
[32m+[m[32m}[m
[32m+[m
[32m+[m[32m.ai-planner__total-label {[m
[32m+[m[32m  color: var(--color-text-muted);[m
[32m+[m[32m  margin-right: 8px;[m
[32m+[m[32m}[m
 [m
 .ai-planner__table {[m
   width: 100%;[m
[36m@@ -42,22 +60,33 @@[m
   overflow: hidden;[m
   transition: background-color 0.3s ease, border-color 0.3s ease;[m
 }[m
[31m-.ai-planner__table th, .ai-planner__table td {[m
[32m+[m
[32m+[m[32m.ai-planner__table th,[m
[32m+[m[32m.ai-planner__table td {[m
   text-align: left;[m
   padding: 12px 16px;[m
   border-bottom: 1px solid var(--color-border);[m
   font-size: 0.9rem;[m
 }[m
[32m+[m
 .ai-planner__table th {[m
   font-family: var(--font-mono);[m
   color: var(--color-text-muted);[m
   font-weight: 500;[m
 }[m
[31m-.ai-planner__table tr:last-child td { border-bottom: none; }[m
 [m
[31m-.ai-planner__note { margin-top: 16px; font-size: 0.8rem; color: var(--color-text-muted); }[m
[32m+[m[32m.ai-planner__table tr:last-child td {[m
[32m+[m[32m  border-bottom: none;[m
[32m+[m[32m}[m
[32m+[m
[32m+[m[32m.ai-planner__note {[m
[32m+[m[32m  margin-top: 16px;[m
[32m+[m[32m  font-size: 0.8rem;[m
[32m+[m[32m  color: var(--color-text-muted);[m
[32m+[m[32m}[m
 [m
 @media (max-width: 680px) {[m
[32m+[m
   /* Ocultamos la cabecera tradicional de la tabla en móviles */[m
   .ai-planner__table thead {[m
     display: none;[m
[36m@@ -108,4 +137,15 @@[m
     padding-top: 10px;[m
     padding-bottom: 12px;[m
   }[m
[32m+[m[32m}[m
[32m+[m
[32m+[m[32m.planner-error {[m
[32m+[m[32m  margin-top: 1rem;[m
[32m+[m[32m  padding: 1rem;[m
[32m+[m[32m  border: 1px solid #dc2626;[m
[32m+[m[32m  border-radius: 8px;[m
[32m+[m[32m  background-color: rgba(220, 38, 38, 0.1);[m
[32m+[m[32m  color: #b91c1c;[m
[32m+[m[32m  font-size: 0.95rem;[m
[32m+[m[32m  line-height: 1.5;[m
 }[m
\ No newline at end of file[m
[1mdiff --git a/src/app/components/ai-planner/ai-planner.html b/src/app/components/ai-planner/ai-planner.html[m
[1mindex dccb517..4c27894 100644[m
[1m--- a/src/app/components/ai-planner/ai-planner.html[m
[1m+++ b/src/app/components/ai-planner/ai-planner.html[m
[36m@@ -4,38 +4,43 @@[m
   <p class="ai-planner__lead">{{ translations.lead }}</p>[m
 [m
   <form class="ai-planner__form" (submit)="$event.preventDefault(); generatePlan(ideaInput)">[m
[31m-    <textarea[m
[31m-      #ideaInput[m
[31m-      class="ai-planner__input"[m
[31m-      rows="3"[m
[31m-      [placeholder]="translations.placeholder"[m
[31m-    ></textarea>[m
[32m+[m[32m    <textarea #ideaInput class="ai-planner__input" rows="3" [placeholder]="translations.placeholder"></textarea>[m
     <button type="submit" class="btn btn--primary" [disabled]="isGenerating()">[m
       {{ isGenerating() ? translations.buttonLoading : translations.button }}[m
     </button>[m
   </form>[m
 [m
[32m+[m[32m  @if