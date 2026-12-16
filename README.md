# README — Evaluación

> **Curso:** PROGRAMACION WEB - II  
> **Código:** 30690  
> **Evaluación:** [EI]  
> **Equipo:** [GRUPO 5]  

## 1. Integrantes

| Integrante | Rol | Aporte principal |
|---|---|---|
| [Valeria Ravina Pérez] | [Base de datos y backend en la nube (Act. 1A)] | [Configuración de MongoDB Atlas, conexión del backend con Mongoose y despliegue del backend en Render con sus variables de entorno] |
| [Alejandro Daniel Quispe Nieto] | [Auditoría con Lighthouse, pruebas funcionales y documentación de la Actividad 4] | [Ejecución de la auditoría Lighthouse en producción, registro de resultados y hallazgos, propuesta de mejoras y pruebas funcionales de inicio de sesión, registro de solicitudes y cierre de sesión.] |
| [Alejandro Chero Izaguirre] | [Seguridad de la aplicación desplegada (Act. 3)] | [Implementación de Helmet.js en Express, protección CSRF mediante middleware, integración del token CSRF en React y pruebas de seguridad] |
| Ian Palmieri | Despliegue del frontend en Vercel (Act. 1B) | Configuración y publicación del frontend React en Vercel, configuración de variables de entorno, ajustes de compilación con Vite y configuración de rutas SPA mediante vercel.json. |
| Rodrigo Arturo Paredes Santa Cruz | Pruebas End-to-End en producción (Act. 2) | Ejecución de pruebas End-to-End en producción (Vercel y Render), validación de autenticación, creación de solicitudes (POST 201), persistencia tras recarga y verificación de datos en BD. |
## 2. Descripción y objetivo

**Problema:**  
En el caso progresivo "Plataforma de Gestión de Solicitudes Académicas", una solución que solo funciona en la computadora local no demuestra que pueda desplegarse ni que sus partes se comuniquen en un entorno real. Además, al publicarla en Internet aumentan los riesgos de seguridad y hace falta comprobar su estado antes de darla por terminada. El equipo necesitaba llevar la plataforma a la nube con frontend, backend y base de datos conectados, protegerla y verificarla.

**Objetivo:**  
Desplegar la plataforma de forma full-stack (frontend en Vercel, backend en Render y base de datos en MongoDB Atlas), demostrar su funcionamiento de extremo a extremo con la configuración de entorno necesaria, aplicar medidas de seguridad (HTTPS/SSL, protección contra XSS y CSRF, y Helmet.js) y revisar el resultado con una auditoría de Lighthouse, justificando las decisiones técnicas tomadas.

**Solución desarrollada:**  
- **Actividad 1A – Base de datos y backend en la nube:**
  - **MongoDB Atlas:** se creó un clúster gratuito (M0) con la base `solicitudes_db`, un usuario de base de datos para la aplicación y el acceso de red necesario para que Render pueda conectarse.
  - **Backend con Mongoose:** el backend de Express guarda las solicitudes en Atlas, en lugar de la memoria del servidor. La conexión se lee de la variable de entorno `MONGODB_URI`, por lo que no queda escrita en el código.
  - **Render:** el backend se desplegó como Web Service (carpeta `backend`, `npm install` y `npm start`) en https://ei-prog-web-ava.onrender.com. La ruta `GET /` responde `{"mensaje":"API funcionando"}`.
  - **Variables de entorno:** se configuraron en Render, sin publicar sus valores: `MONGODB_URI`, `JWT_SECRET`, `JWT_EXPIRES_IN`, `COOKIE_SECURE`, `FRONTEND_URL` (para el CORS), `AUTH_USER`, `AUTH_PASSWORD_HASH`, `CSRF_SECRET` y `NODE_ENV`.
  - **Cookie de sesión:** como Vercel y Render están en dominios distintos, la cookie se envía con `SameSite=None` y `Secure` cuando `COOKIE_SECURE=true`.
  - Evidencias en `docs/evidencias-act1A/`.

- **Actividad 1B – Despliegue del frontend en Vercel:**

Se realizó el despliegue de la interfaz frontend de la Plataforma de Gestión de Solicitudes Académicas utilizando Vercel, conectando el proyecto React desarrollado con Vite.

**Configuración realizada:**

- **Plataforma:** Vercel.
- **Framework:** Vite.
- **Directorio raíz:** `frontend-react`.
- **Comando de compilación:** `npm run build`.
- **Directorio de salida:** `dist`.
- **Variable de entorno:** `VITE_API_URL`, configurada con la dirección del backend desplegado en Render: `https://ei-prog-web-ava.onrender.com/api`.
- **Dominio de producción:** https://ei-prog-web-ava.vercel.app

**Configuración de rutas:**

Se incorporó el archivo `vercel.json` dentro de `frontend-react`, utilizando una regla rewrite que dirige las solicitudes a `index.html`. Esto permite que la aplicación React gestione las rutas del lado del cliente y evita errores al acceder directamente o recargar una ruta.

**Validación del despliegue:**

Se comprobó que el dominio público utiliza HTTPS, que Vercel completa la compilación y que la interfaz de Gestión de Solicitudes Académicas carga correctamente.

Durante las pruebas de integración con el backend se identificó una respuesta HTTP 403 relacionada con la ausencia del token CSRF. También se detectó que la conexión Git de Vercel apunta a un repositorio distinto del repositorio principal del equipo. Por ello, queda pendiente corregir la conexión y comprobar el funcionamiento completo de la autenticación y las operaciones de la plataforma.

- **Actividad 2** - Pruebas End-to-End en producción: se validó el flujo completo en `https://ei-prog-web-ava-six.vercel.app` (inicio de sesión, creación de solicitud con `POST` `201`, persistencia tras recarga y lectura JSON con `GET` `200`).
- **Actividad 3** – Seguridad de la aplicación desplegada: se implementaron medidas de seguridad en el backend y frontend para reducir riesgos comunes en aplicaciones web.

  - HTTPS/SSL: la aplicación utiliza HTTPS en las direcciones de producción de Vercel y Render, permitiendo cifrar la comunicación entre el navegador y los servidores.
  - Protección contra XSS: React escapa automáticamente el contenido interpolado en JSX, evitando que los datos ingresados se interpreten directamente como código HTML o JavaScript. Se evita el uso de dangerouslySetInnerHTML para mostrar contenido no confiable.
  - Protección contra CSRF: se implementó un middleware que genera y verifica tokens CSRF. El frontend envía el token mediante el encabezado X-CSRF-Token en las operaciones que modifican información. El backend rechaza las solicitudes sin un token válido con una respuesta HTTP 403.
  - Helmet.js: se instaló y configuró Helmet.js en Express para establecer cabeceras HTTP de seguridad, como Content-Security-Policy, Strict-Transport-Security, X-Content-Type-Options y X-Frame-Options.

Pruebas realizadas: se comprobó localmente el inicio de sesión, el registro de solicitudes y el rechazo de una solicitud sin token CSRF.
- **Actividad 4**- revisión de la aplicación

Revisamos la aplicación con Lighthouse para conocer su estado y ver qué podemos mejorar.

- **Enlace revisado:** https://ei-prog-web-ava-six.vercel.app
- **Entorno:** Producción
- **Fecha:** 15/12/2026
- **Dispositivo:** Escritorio

**Resultados de Lighthouse**
- Rendimiento: 100
- Accesibilidad: 97
- Prácticas recomendadas: 77
- SEO: 90

**¿Qué encontramos?**
- Falta una región principal `<main>`, que ayuda a las personas que navegan con lectores de pantalla.
- Falta una descripción de la página para buscadores.
- Lighthouse marcó la cookie de sesión como cookie de terceros porque la aplicación está en Vercel y la API en Render.

**¿Qué proponemos mejorar?**
- Agregar la región `<main>` y una descripción de la página.
- Revisar con el equipo la configuración de la cookie y su funcionamiento entre Vercel y Render.

**Pruebas realizadas**
- Inicié sesión y cargó la lista de solicitudes.
- Registré una solicitud y apareció en la lista.
- Recargué la página y comprobé que la solicitud seguía allí.
- Cerré sesión y volvió a aparecer la pantalla de acceso.

**Conclusión**
- La aplicación obtuvo 100 en rendimiento y completó correctamente las pruebas de inicio de sesión y registro de solicitudes.
- Lighthouse identificó mejoras posibles en accesibilidad, prácticas recomendadas y SEO.
- El equipo propone agregar `<main>`, incluir una descripción para buscadores y revisar la compatibilidad de la cookie entre Vercel y Render.

## 3. Cómo ejecutar o revisar

**Aplicación desplegada:**
- Frontend (Vercel): https://ei-prog-web-ava-six.vercel.app
- Backend (Render): https://ei-prog-web-ava.onrender.com
- Base de datos: MongoDB Atlas (`solicitudes_db`)

**Ejecutar en local:**

```bash
# Terminal 1 - Backend (puerto 4000)
cd backend
npm install
npm start

# Terminal 2 - Frontend (puerto 5173)
cd frontend-react
npm install
npm run dev
```

**Configuración previa del backend:** copiar `backend/.env.example` como `backend/.env` y completar `JWT_SECRET` y `CSRF_SECRET` (textos largos y aleatorios), `MONGODB_URI` (cadena de conexión de MongoDB Atlas), `AUTH_USER` (correo de acceso) y `AUTH_PASSWORD_HASH` (hash bcrypt de la contraseña). Para generar el hash, desde la carpeta `backend`:

```bash
node -e "import('bcryptjs').then(b => console.log(b.default.hashSync('TU_CLAVE', 10)))
```

**Pasos de revisión:**
1. Abrir https://ei-prog-web-ava.onrender.com y comprobar que responde `{"mensaje":"API funcionando"}`. La primera carga puede tardar hasta 50 segundos, porque el plan gratuito de Render se duerme cuando no se usa.
2. Abrir https://ei-prog-web-ava-six.vercel.app. La aplicación muestra la pantalla de inicio de sesión.
3. Iniciar sesión con las credenciales de revisión.
4. Registrar una solicitud y comprobar que aparece en la lista.
5. Recargar la página y comprobar que la solicitud sigue ahí, porque está guardada en MongoDB Atlas.
6. Cerrar sesión y comprobar que vuelve a la pantalla de acceso.
7. Revisar las evidencias en la carpeta `docs/`.

> No publicar contraseñas, tokens, credenciales ni datos sensibles.

## 4. Evidencias

Las evidencias se encuentran en la carpeta `docs/`

## 5. Matriz de participación

| Integrante | Desarrollo | Pruebas | Documentación | Exposición | Evidencia de participación |
|---|---|---|---|---|---|
| Valeria Ravina Pérez | Alta | Alta | Alta | Sí | Commits en GitHub y capturas de la Actividad 1A en `docs/evidencias-act1A/`. |
| Alejandro Daniel Quispe Nieto | Alta | Alta | Alta | Sí | Evidencias de la Actividad 4 en `docs/evidencias-act4/`. |
| Alejandro Chero Izaguirre | Alta | Alta | Alta | No | Commits en GitHub relacionados con la Actividad 3. |
| Ian Palmieri | Alta | Media | Alta | Si | Configuración de Vercel, despliegues de producción y capturas en `docs/evidencias-act1B/`. |
| Rodrigo Arturo Paredes Santa Cruz | Alta | Alta | Alta | Sí | Commits en GitHub y capturas de la prueba end-to-end de la Actividad 2 en `docs/evidencias-act2/`. |

## 6. Video de exposición

**Video público de YouTube:** https://youtu.be/qiJiNbpquxQ?si=0iEQ2jYsvv6Dyl6B

Todos los integrantes deben participar en la exposición con sus cámaras prendidas y explicar el procedimiento, la solución desarrollada y las decisiones tomadas.

## 7. Conclusiones

- Desplegar el frontend, el backend y la base de datos en servicios distintos (Vercel, Render y MongoDB Atlas) permite publicar y actualizar cada parte por separado, pero exige configurar bien las URLs y el CORS para que se comuniquen.
- Las variables de entorno permiten mantener claves y cadenas de conexión fuera del código y del repositorio, y usar valores distintos en local y en producción.
- Pasar de datos en memoria a MongoDB Atlas hace que la información quede guardada en una base remota. Se comprobó el flujo completo: inicio de sesión, registro de una solicitud desde el frontend y su almacenamiento en Atlas.
- Cuando el frontend y el backend están en dominios distintos, la cookie de sesión necesita una configuración específica en producción (`SameSite=None` y `Secure`), algo que no se nota al trabajar en local.
- La aplicación obtuvo 100 en rendimiento, 97 en accesibilidad, 77 en prácticas recomendadas y 90 en SEO.
- Las pruebas confirmaron que se puede iniciar sesión, registrar una solicitud y cerrar sesión.
- Lighthouse señaló que conviene agregar una región `<main>`, una descripción para buscadores y revisar la compatibilidad de la cookie de sesión entre Vercel y Render.
- Estas mejoras ayudarían a que la aplicación sea más accesible y compatible con distintos navegadores.
- [COMPLETAR cuando el equipo termine las Act. 3 y 4: conclusión sobre seguridad (HTTPS/SSL, XSS, CSRF y Helmet.js) y sobre la auditoría de Lighthouse.]

---

**Última actualización:** [15/12/2026]
