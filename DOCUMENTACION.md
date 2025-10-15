# Documentación funcional de TuAppGym

## 1. Visión general
TuAppGym es una aplicación web pensada para la administración diaria de un gimnasio. El frontend está construido con Next.js 14 y React 18, y se comunica con un backend desplegado en Render mediante peticiones HTTP autenticadas. La URL base del servicio (`NEXT_PUBLIC_SERVER_BASE_URL`) apunta al backend `club-ciudad-gym-backend`, lo que confirma que la aplicación está orientada a la gestión de socios, pagos y comunicaciones del club.【F:.env†L1-L1】【F:package.json†L1-L33】

## 2. Stack tecnológico
- **Framework web:** Next.js 14 (`next@14.0.4`) con React 18 para el renderizado universal (SSR/SSG) y enrutamiento.【F:package.json†L1-L33】  
- **Librerías de UI:** Material UI (`@mui/material`, `@mui/icons-material`, `@mui/lab`, `@mui/x-date-pickers(-pro)`) y el set de íconos de Material Design (`@mdi/*`) para construir formularios ricos, tablas y componentes interactivos.【F:package.json†L11-L28】  
- **Estilos utilitarios:** Tailwind CSS 3 con una paleta personalizada y sombras predefinidas para mantener consistencia visual.【F:tailwind.config.js†L1-L34】  
- **Gestión de tablas y selectores:** `react-data-table-component` y `react-select` permiten construir listados filtrables de socios, actividades y planes.【F:package.json†L11-L28】  
- **Manejo de fechas y pagos:** `dayjs` para manipular fechas y utilidades propias (`utils.js`) para dar formato y validar pagos.【F:package.json†L11-L28】【F:utils.js†L1-L47】  
- **Autenticación:** `jwt-decode` para interpretar tokens JWT provistos por el backend.【F:package.json†L11-L28】  
- **HTTP client:** `axios` para consumir la API REST del backend.【F:package.json†L11-L28】  
- **Experiencia offline:** `next-pwa` integra un service worker (`sw.js`) y salida en `public/` para brindar capacidades de PWA.【F:next.config.js†L1-L23】

## 3. Estructura esperada del proyecto
Aunque el árbol actual no incluye la carpeta `src`, la configuración de Tailwind define los patrones de archivo que usa la aplicación. La estructura típica contempla:
- `src/app/` o `src/pages/`: pantallas de inicio de sesión, dashboard, administración de socios, control de cuotas y mensajería interna.
- `src/components/`: componentes reutilizables como formularios de alta, tarjetas de socio, modales y tablas.
- `src/styles/` o archivos CSS asociados a Tailwind para estilos globales.

Esta organización facilita el uso del App Router de Next.js 14 o del router clásico, según la carpeta que se utilice.【F:tailwind.config.js†L1-L10】

## 4. Integración con el backend
- **Base URL configurable:** el entorno define `NEXT_PUBLIC_SERVER_BASE_URL` que se utiliza desde `axios` para todas las solicitudes al backend. Cambiando esta variable se puede apuntar a entornos de staging o producción sin tocar el código fuente.【F:.env†L1-L1】  
- **Manejo de tokens:** `jwt-decode` permite extraer claims del token para validar sesiones y permisos. En combinación con Next.js se puede manejar autenticación tanto en cliente como en servidor.【F:package.json†L11-L28】

## 5. Utilidades clave (`utils.js`)
El archivo `utils.js` centraliza funciones reutilizables que simplifican la lógica de presentación:
- `dateToString`: transforma fechas (incluidos objetos Day.js) a formato `dd/mm/yyyy` para mostrar vencimientos y altas de socios.【F:utils.js†L1-L12】
- `isPaymentOk`: compara el mes de la última cuota pagada con el mes actual para determinar si el socio está al día.【F:utils.js†L14-L22】
- `messageTypes`: catálogo de tipos de avisos (alerta, aviso, información) con colores Tailwind para notificaciones internas.【F:utils.js†L24-L37】
- `sameMonth`: verifica si una fecha cae en el mismo mes que el actual, útil para resaltar actividades vigentes.【F:utils.js†L39-L51】
- `tableCustomStyles`: tema reutilizable para `react-data-table-component`, asegurando colores, sombras y controles consistentes con la marca del gimnasio.【F:utils.js†L53-L97】

Estas utilidades permiten mantener la lógica de formato y validación fuera de los componentes, promoviendo reutilización y pruebas independientes.

## 6. Experiencia de usuario y diseño
- **Paleta y branding:** se definen colores personalizados (`purple`, `red`, `blue`) alineados con los tonos del club, junto con sombras (`gray`, `lightblue`, `blue`) para aportar profundidad en tarjetas y modales.【F:tailwind.config.js†L11-L33】  
- **Componentes ricos:** el uso combinado de Tailwind y Material UI facilita construir layouts responsivos, formularios con validaciones visuales y componentes complejos como date pickers o autocompletados.【F:package.json†L11-L28】【F:tailwind.config.js†L11-L33】  
- **PWA y offline:** `next-pwa` habilita cacheo de recursos y permite que socios o administradores accedan a la app en dispositivos móviles incluso con conectividad inestable.【F:next.config.js†L1-L23】

## 7. Scripts y flujo de desarrollo
Los comandos disponibles en `package.json` cubren el ciclo de vida completo:
- `npm run dev`: levanta el servidor de desarrollo de Next.js con hot reload.
- `npm run build`: genera el build optimizado para producción.
- `npm run start`: sirve el build optimizado en modo producción.
- `npm run lint`: ejecuta ESLint con la configuración oficial de Next.js.【F:package.json†L1-L33】

El README del proyecto describe el flujo básico de instalación y despliegue, y se puede complementar con esta guía para nuevos integrantes del equipo.【F:README.md†L1-L42】

## 8. Próximos pasos sugeridos
1. **Restaurar la carpeta `src/`** con las páginas y componentes para que el proyecto pueda ejecutarse localmente (actualmente `npm run dev` falla por falta de directorios).
2. **Documentar endpoints** consumidos por `axios` (altas de socios, planes, mensajes, etc.) y los modelos de datos esperados desde `club-ciudad-gym-backend`.
3. **Agregar flujos de QA** (tests unitarios y de integración) para validar las utilidades y las vistas críticas como el dashboard de pagos.
4. **Ampliar la documentación** con diagramas de navegación y manuales para el personal del gimnasio una vez que el frontend esté nuevamente disponible.
