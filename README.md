# README — Evaluación

> **Curso:** PROGRAMACION WEB - II  
> **Código:** 30690  
> **Evaluación:** [EI]  
> **Equipo:** [GRUPO 5]  

## 1. Integrantes

| Integrante | Rol | Aporte principal |
|---|---|---|
| [Valeria Ravina Pérez] | [Base de datos y backend en la nube (Act. 1A)] | [Configuración de MongoDB Atlas, conexión del backend con Mongoose y despliegue del backend en Render con sus variables de entorno] |
| [Nombre 2] | [Rol] | [Aporte] |
| [Nombre 3] | [Rol] | [Aporte] |
| [Nombre 4] | [Rol] | [Aporte] |
| [Nombre 5] | [Rol] | [Aporte] |

## 2. Descripción y objetivo

**Problema:**  
En el caso progresivo "Plataforma de Gestión de Solicitudes Académicas", una solución que solo funciona en la computadora local no demuestra que pueda desplegarse ni que sus partes se comuniquen en un entorno real. Además, al publicarla en Internet aumentan los riesgos de seguridad y hace falta comprobar su estado antes de darla por terminada. El equipo necesitaba llevar la plataforma a la nube con frontend, backend y base de datos conectados, protegerla y verificarla.

**Objetivo:**  
Desplegar la plataforma de forma full-stack (frontend en Vercel, backend en Render y base de datos en MongoDB Atlas), demostrar su funcionamiento de extremo a extremo con la configuración de entorno necesaria, aplicar medidas de seguridad (HTTPS/SSL, protección contra XSS y CSRF, y Helmet.js) y revisar el resultado con una auditoría de Lighthouse, justificando las decisiones técnicas tomadas.

**Solución desarrollada:**  
- **Actividad 1 – Despliegue full-stack en la nube (Parte A: base de datos y backend):** se creó un clúster gratuito en MongoDB Atlas (`solicitudes_db`) y se conectó el backend de Express mediante Mongoose, usando la variable de entorno `MONGODB_URI`. Luego se desplegó el backend en Render (https://ei-prog-web-ava.onrender.com) con sus variables de entorno, y se ajustó la cookie de sesión (`SameSite=None` y `Secure`) para que funcione entre Vercel y Render.
- **Actividad 2**
- **Actividad 3** 
- **Actividad 4 - ## Actividad 4: revisión de la aplicación

Revisamos la aplicación con Lighthouse para conocer su estado y ver qué podemos mejorar.

- **Enlace revisado:** [pegar URL]
- **Entorno:** Local / Producción
- **Fecha:** [fecha]
- **Dispositivo:** Móvil / Escritorio

**Resultados de Lighthouse**
- Rendimiento: [puntaje]
- Accesibilidad: [puntaje]
- Prácticas recomendadas: [puntaje]
- SEO: [puntaje]

**¿Qué encontramos?**
- [Hallazgo importante y qué significa para la aplicación.]

**¿Qué proponemos mejorar?**
- [Mejora propuesta y por qué ayudaría.]

**Pruebas realizadas**
- [Qué probamos y qué ocurrió.]

**Evidencias**
- [Reporte de Lighthouse](docs/evidencias-act4/nombre-del-reporte.html)
- [Captura de resultados](docs/evidencias-act4/nombre-de-la-captura.png)

**Conclusión**
[En pocas palabras, cómo quedó la aplicación y cuál sería el siguiente paso.]** 

## 3. Cómo ejecutar o revisar

```bash
```

**Pasos de revisión:**
1. 
2. 
3. 

> No publicar contraseñas, tokens, credenciales ni datos sensibles.

## 4. Evidencias

Las evidencias se encuentran en la carpeta `docs/`

## 5. Matriz de participación

| Integrante | Desarrollo | Pruebas | Documentación | Exposición | Evidencia de participación |
|---|---|---|---|---|---|
| [Valeria Ravina Pérez] | [Alta] | [Alta] | [Alta] | [Sí] | [Commits en GitHub y capturas de la Act. 1A en `docs/evidencias-act1A/`] |
| [Nombre 2] | [Alta/Media/Baja] | [Alta/Media/Baja] | [Alta/Media/Baja] | [Sí/No] | [Commits, avances, etc.] |
| [Nombre 3] | [Alta/Media/Baja] | [Alta/Media/Baja] | [Alta/Media/Baja] | [Sí/No] | [Commits, avances, etc.] |
| [Nombre 4] | [Alta/Media/Baja] | [Alta/Media/Baja] | [Alta/Media/Baja] | [Sí/No] | [Commits, avances, etc.] |
| [Nombre 5] | [Alta/Media/Baja] | [Alta/Media/Baja] | [Alta/Media/Baja] | [Sí/No] | [Commits, avances, etc.] |

## 6. Video de exposición

**Video público de YouTube:** [PEGAR AQUÍ EL ENLACE]

Todos los integrantes deben participar en la exposición con sus cámaras prendidas y explicar el procedimiento, la solución desarrollada y las decisiones tomadas.

## 7. Conclusiones

- Desplegar el frontend, el backend y la base de datos en servicios distintos (Vercel, Render y MongoDB Atlas) permite publicar y actualizar cada parte por separado, pero exige configurar bien las URLs y el CORS para que se comuniquen.
- Las variables de entorno permiten mantener claves y cadenas de conexión fuera del código y del repositorio, y usar valores distintos en local y en producción.
- Pasar de datos en memoria a MongoDB Atlas hace que la información quede guardada en una base remota. Se comprobó el flujo completo: inicio de sesión, registro de una solicitud desde el frontend y su almacenamiento en Atlas.
- Cuando el frontend y el backend están en dominios distintos, la cookie de sesión necesita una configuración específica en producción (`SameSite=None` y `Secure`), algo que no se nota al trabajar en local.
- [COMPLETAR cuando el equipo termine las Act. 3 y 4: conclusión sobre seguridad (HTTPS/SSL, XSS, CSRF y Helmet.js) y sobre la auditoría de Lighthouse.]

---

**Última actualización:** [DD/MM/AAAA]
