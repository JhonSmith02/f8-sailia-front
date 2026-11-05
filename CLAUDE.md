# CLAUDE.md — front-end (Landing SPA)

Landing pública de Sailia + shell de login. React 19 · Vite 8 · TypeScript ~6 · Tailwind v4 · React Router 7 · Framer Motion. Sin backend propio: el único consumidor de API es el formulario de leads.

## Comandos

```bash
npm run dev       # vite (http://localhost:5173)
npm run build     # tsc -b && vite build
npm run lint      # eslint .
npm run preview   # servir dist/
```

Entorno: **solo variables con prefijo `VITE_`** llegan al bundle, y quedan expuestas en el cliente. Hoy existe una única variable, `VITE_API_URL` (`.env.local`, plantilla en `.env.example`). **Nunca pongas aquí una API key, un token ni una credencial**: todo lo secreto vive en `back-end/`.

---

## 1. Reglas de estado

- **No hay ni debe introducirse un store global** (nada de Redux/Zustand) sin que el usuario lo pida. El sitio es una landing; `useState` local es suficiente y es el patrón vigente.
- **La única excepción es el idioma**: `src/context/LanguageContext.tsx` (`LanguageProvider` en `App.tsx`, hook `useLanguage()`). Guarda `'es' | 'en'` en `localStorage` con `try/catch` y cae a `navigator.language`. Todo texto visible se declara por idioma en constantes del módulo (`Record<'es' | 'en', …>`) y se elige con `useLanguage()`; no se meten otros estados en ese contexto.
- **El estado se eleva al ancestro común y baja como callbacks.** `LandingPage` es la única dueña del estado del modal de leads (`isModalOpen`, `modalInterest`) y expone `openLeadModal(interest)`. Las secciones lo reciben como prop `onOpenModal` y **no conocen al modal**:
  - `Navbar` / `Footer`: `onOpenModal: () => void` (interés fijo `DEMO`).
  - `Hero`: `onOpenModal: () => void` (interés `DIGITAL_EMPLOYEE`).
  - `Pricing`: `onOpenModal: (interest: InterestType) => void` (interés por plan).
- **Estado de red como máquina de estados de 4 valores**, nunca banderas sueltas:
  `useState<'idle' | 'loading' | 'success' | 'error'>('idle')`. Extiéndela con nuevos literales, no con booleanos paralelos.
- **Los formularios son no controlados por defecto**: se leen con `new FormData(e.currentTarget)` en el submit (ver `LeadModal`). Solo usa `value`/`onChange` cuando la UI dependa del valor mientras se escribe (`LoginPage` lo hace para poder mostrar/ocultar la contraseña).
- **Todo efecto con temporizador o listener devuelve su limpieza.** Es una regla dura aquí porque hay varios autoplays: `Hero` (motor de conversación simulada), `ValueProps` (`AUTOPLAY_MS = 9500`), `LoginPage` (`SLIDE_MS = 6000`), `LandingPage` (scroll y mousemove). Un `setInterval`/`setTimeout`/`addEventListener` sin `return () => ...` es un bug.
- Los datos estáticos de contenido (planes, beneficios, escenarios de chat, integraciones, slides) van en **constantes a nivel de módulo, fuera del componente**, no dentro del cuerpo de render.
- Las listas decorativas generadas (campo de estrellas) usan fórmulas deterministas (`(i * 41 + 11) % 100`), **nunca `Math.random()`**: evita el desajuste entre renders y el parpadeo.

## 2. Estructura y componentes

```
src/
  main.tsx                 createRoot + StrictMode
  App.tsx                  BrowserRouter + Routes  (export default)
  index.css                design tokens + keyframes + utilidades  ← ÚNICO archivo CSS
  pages/                   una ruta = un archivo  (LandingPage, LoginPage)
  sections/                bloques de página de pantalla completa  (Hero, ValueProps, Pricing, Roadmap, Footer)
  components/              piezas reutilizables/transversales  (Navbar, LeadModal)
  context/                 LanguageContext (único contexto permitido: idioma)
  types/                   interfaces compartidas
  assets/                  imágenes y svg importados por módulo
```

- **Exportaciones nombradas en todo `pages/`, `sections/` y `components/`** (`export const Hero = ...`). La única excepción es `App.tsx`, que es `export default`.
- Dónde colocar algo nuevo: ¿es una ruta? → `pages/`. ¿Es una franja vertical de la landing? → `sections/`. ¿Se usa en más de una página o es un overlay? → `components/`.
- **Las props se declaran con una `interface <Nombre>Props` justo encima del componente.** (Los archivos existentes arrastran comentarios copiados como `interface FooterProps { // o FooterProps` — no los repliques; corrígelos si tocas el archivo.)
- Los iconos SVG se escriben inline como componentes pequeños dentro del archivo que los usa (`MailIcon`, `LockIcon`, `ChatBubbleIcon`, `DoubleCheck`). **No añadas una librería de iconos.**
- Las secciones exponen su ancla de navegación con `id` (`#soluciones`, `#precios`, `#integraciones`). `Navbar` y `Footer` enlazan a esos ids; `LandingPage` hace scroll al hash con `location.hash`. Si renombras un `id`, actualiza los tres.
- Navegación entre rutas con `<Link>` de react-router; anclas dentro de la misma página con `<a href="#...">`.
- Framer Motion: entradas con `initial`/`animate` en el hero y el navbar; el resto con `whileInView` + `viewport={{ once: true }}`. La curva de easing compartida es `[0.22, 1, 0.36, 1]`. Las listas animadas al montar/desmontar van dentro de `<AnimatePresence>` y necesitan `key` estable.

## 3. Reglas de contenido comercial (`sections/Pricing.tsx` y copy de venta)

El contenido de precios no es decoración: es el contrato con el que se factura. Reglas duras.

- **Una función solo puede listarse si existe en el código.** Antes de añadir un bullet a un plan, verifica que esté implementado en `agenteia/` o en `back-end/`. Lo que esté en desarrollo va en una sección aparte y con fecha, nunca dentro de la tarjeta de un plan.
- **La moneda depende del mercado**, no del gusto: `COP` para Colombia, `USD` para Panamá y charter internacional. Si conviven ambos, se selecciona por mercado; no se muestra una conversión calculada en el cliente.
- **Cada tarjeta de plan declara tres cosas obligatorias**: el precio de la suscripción, el precio de la implementación (visible, no en letra pequeña) y el **límite de conversaciones IA al mes**. Un plan sin límite explícito no se puede facturar.
- **Nunca se anuncia "ilimitado".** La unidad medida es la conversación gestionada (definición en el `CLAUDE.md` de la raíz).
- **Las tarifas de WhatsApp (Meta) van aparte y se dice.** Desde el 1-oct-2026 Meta cobra cada respuesta del agente directo a la cuenta de WhatsApp del cliente. Toda sección de precios muestra, en ambos idiomas y visible junto a los planes, que el precio no incluye las tarifas de Meta y que el cliente las paga directo según el país de sus clientes. Nunca se escribe "WhatsApp incluido" ni se sugiere que el plan cubre esos cargos.
- **"Líneas" significa números de WhatsApp.** No se mezcla con barcos, sedes o recursos: Meta da 1.000 respuestas gratis por número al mes, así que el número de líneas cambia el costo del cliente.
- Los datos de los planes viven en constantes a nivel de módulo (`pricingDataCO`, `pricingDataUSD`, `commonFeaturesByLang`), fuera del componente — es el patrón vigente y la regla general de la sección 1.
- El tipo `InterestType` de `LeadModal.tsx` sigue espejando el enum `LeadInterest` de Prisma. **Si se renombra un plan en la UI, el enum del esquema no cambia solo**: renombrar en el front-end sin migrar el enum rompe `POST /leads` con 400.
- El texto de prueba/piloto debe corresponder a lo que la operación puede sostener. Montar un tenant nuevo es trabajo manual de horas: no ofrezcas una ventana de prueba más corta que el tiempo real de implementación.

## 4. Reglas de estilos

- **Tailwind v4 CSS-first.** No hay ni debe crearse `tailwind.config.js`. El plugin se registra en `vite.config.ts` (`@tailwindcss/vite`) y todo el diseño vive en `src/index.css`.
- **Todo color, fuente y animación se declara como token en el bloque `@theme` de `src/index.css`** y se consume por su clase utilitaria generada:
  - Fondos: `bg-void`, `bg-abyss`, `bg-panel`, `bg-panel-2`.
  - Texto: `text-ink`, `text-ink-secondary`, `text-ink-tertiary`, `text-ink-muted`, `text-ink-faint`.
  - Marca/neón: `text-neon-cyan`, `text-neon-violet`, `text-brand`, `text-neon-teal`, …
  - Tipografía: `font-sans` (Inter) y `font-display` (Space Grotesk), cargadas desde Google Fonts en `index.html`.
  - Animaciones: `animate-aurora-a|b|c`, `animate-float-y`, `animate-shimmer`, `animate-pulse-glow`, `animate-beam-spin`, `animate-marquee`, `animate-twinkle`, `animate-scanline`, `animate-pulse-ring`.
- **Antes de escribir un hex, busca su token.** `#02030A` es `bg-void`, `#EDF2FA` es `text-ink`, `#22D3EE` es `neon-cyan`. Un hex duplicado en JSX es deuda.
- Los **gradientes, glows, `boxShadow`, máscaras y colores por dato** sí van en `style={{ ... }}` inline: es el patrón deliberado del proyecto, porque Tailwind no genera clases dinámicas (`plan.accent`, `platformTokens.headerGradient`). No intentes moverlos a clases con interpolación de strings — Tailwind no las detecta.
- **Las utilidades compuestas se definen una sola vez en `@layer utilities` de `index.css`**, nunca duplicadas en componentes: `glass-panel`, `glass-panel-strong`, `beam-border`, `neon-edge`, `text-gradient`, `cyber-grid`, `aurora`, `glass-gloss-top`, `glass-shimmer`, `glass-grain`, `cursor-glow`, `typing-dot`, `input-neon`, `checkbox-neon`, `fade-x`, `no-scrollbar`, `message-edge-fade-top`.
- Composición estándar de un panel de cristal: contenedor con `glass-panel`/`glass-panel-strong` + `relative` + `overflow-hidden`, y dentro `<span>` absolutos para los efectos (`beam-border`, `glass-gloss-top`, `glass-grain`) con el mismo `rounded-*`; el contenido real va en un wrapper `relative z-10`.
- Los inputs usan `className="input-neon rounded-xl px-4 py-3.5 text-sm"` y los checkboxes `checkbox-neon`. No estilices controles de formulario desde cero.
- **Mobile-first**: base sin prefijo, luego `sm:`/`md:`/`lg:`/`xl:`. El menú móvil vive en `Navbar` bajo `md:hidden`.
- El z-index tiene una jerarquía establecida: fondo `0` → contenido `1` → navbar `z-[100]` → barra de progreso `z-[200]` → modal `z-[999]`. Respétala.
- Tema oscuro fijo: `html`/`body` están pintados en `#02030A` desde `index.css`. **No hay modo claro**; no introduzcas `dark:` ni un toggle de tema sin pedirlo.

## 5. Patrón de consumo de la API

Hoy existe **una sola llamada de red en todo el proyecto**: `LeadModal.handleSubmit` → `POST {VITE_API_URL}/leads`. Ese archivo es la plantilla de referencia.

```ts
const res = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:3000'}/leads`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(data),
});
if (!res.ok) throw new Error('Error en la petición');
```

Reglas al añadir o modificar una llamada:

- **Siempre `import.meta.env.VITE_API_URL` con fallback `'http://localhost:3000'`.** Nunca una URL absoluta hardcodeada.
- `fetch` nativo. **No agregues axios ni react-query** sin que el usuario lo pida.
- El flujo es siempre: `setStatus('loading')` → `try/catch` → `setStatus('success' | 'error')`. El `catch` no debe tragarse el error en silencio: hay una rama visible de UI para `error`.
- **El payload debe coincidir EXACTAMENTE con el DTO de NestJS.** El back-end corre `ValidationPipe` con `whitelist: true` y `forbidNonWhitelisted: true`: **cualquier clave que no exista en el DTO devuelve 400**, y las que faltan se rechazan si son obligatorias. Contrato actual de `POST /leads` (`back-end/src/leads/dto/create-lead.dto.ts`):

  | Campo | Tipo | Obligatorio | Límite |
  |---|---|---|---|
  | `name` | string | sí | ≤120 |
  | `company` | string | sí | ≤160 |
  | `email` | email | sí | ≤254 |
  | `phone` | string | sí | ≤32 |
  | `sector` | string | sí | ≤100 |
  | `teamSize` | string | no | ≤40 |
  | `message` | string | no | ≤2000 |
  | `interest` | `'DEMO' \| 'PILOT' \| 'DIGITAL_EMPLOYEE' \| 'ENTERPRISE'` | sí | enum |
  | `privacyConsent` | boolean | sí | debe ser `true` |
  | `website` | string | no | ≤0 (honeypot) |

- El tipo `InterestType` de `LeadModal.tsx` **debe seguir espejando el enum `LeadInterest` de Prisma**. Si el back-end añade un valor, actualiza el tipo y las `<option>` del `<select name="interest">` en el mismo cambio.
- `POST /leads` está limitado a **5 peticiones por minuto** por el `ThrottlerGuard`. Un 429 hoy cae en la rama `error` genérica; si diferencias mensajes por código de estado, hazlo leyendo `res.status`.
- Estado real a tener en cuenta: el input honeypot `name="website"` se renderiza en el formulario pero **no se incluye en el objeto `data`**, así que nunca viaja al servidor. La defensa anti-bot está desactivada de hecho. Si la arreglas, hazlo coordinado con el DTO y con `LeadsService`.
- `LoginPage` es hoy **solo maqueta**: su `<form>` hace `onSubmit={(e) => e.preventDefault()}` y no existe autenticación en el back-end. **No inventes un flujo de login, tokens ni rutas protegidas** sin que el usuario lo pida.
- El front-end **nunca** habla con `agenteia/` ni con la base de datos. Todo pasa por la API de `back-end/`.

## 6. Notas de tooling (estado real, no lo "arregles" por tu cuenta)

- `vite.config.ts` solo registra `tailwindcss()`. `@vitejs/plugin-react` y `babel-plugin-react-compiler` están instalados pero **no están conectados**: no hay Fast Refresh ni React Compiler activos, pese a lo que dice el `README.md` (que es la plantilla original de Vite y no describe este proyecto). Si el usuario pide HMR o el compilador, hay que añadir el plugin explícitamente.
- `react-select` y `swiper` figuran en `dependencies` pero **no se usan en ningún archivo**. Los `<select>` son nativos y el carrusel de `LoginPage` es manual con `setInterval` + Framer Motion.
- `tsconfig.app.json` activa `noUnusedLocals`, `noUnusedParameters`, `verbatimModuleSyntax` y `erasableSyntaxOnly`. Por `verbatimModuleSyntax`, **los imports de tipos requieren `import type`** (`import type { Message } from '../types'`).
- ESLint plano con `react-hooks` y `react-refresh`. No hay Prettier configurado: respeta el formato del archivo que estés editando (indentación de 4 espacios en `src/`).
- `src/types/index.ts` y `src/types/mensajes.ts` contienen **la misma interfaz `Message` duplicada**; el código importa desde `../types`. Si necesitas tocarla, consolida en `index.ts` en lugar de editar ambas.
- Los textos de UI existen en español e inglés; todo texto nuevo se escribe en los dos. Mantén el tono de marca ("empleado digital", "Tu mejor vendedor no duerme" / "Your best salesperson never sleeps").
