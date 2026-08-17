# NovaStack — Práctica de Docker

Sitio web estático creado para la asignatura **Tecnologías Emergentes I**, unidad **Introducción a Cloud Computing**, tema **Contenedores con Docker**.

## Integrantes

- Alan Gadiel Aguilar Morales
- Juan Cristian Cruz Quispe
- Yostin Santiago Gabriel Torrez Nina

## Descripción

Página de presentación del equipo NovaStack. Incluye información del equipo, perfiles de sus integrantes, habilidades y una explicación breve de su proceso de trabajo. El proyecto se sirve con Nginx dentro de un contenedor Docker.

## Tecnologías utilizadas

- HTML5
- CSS3
- JavaScript
- Docker
- Nginx Alpine

## Estructura

```text
webnova-docker-practica/
├── index.html
├── styles.css
├── script.js
├── Dockerfile
├── .dockerignore
├── .gitignore
├── GUIA_RESPUESTAS.md
└── README.md
```

## Ejecutar con Docker

Desde PowerShell, dentro de la carpeta del proyecto:

```powershell
docker build -t webdocker:1.0 .
docker run -d -p 8080:80 --name mi-curso-docker webdocker:1.0
```

Abrir <http://localhost:8080>.

Para detener y eliminar el contenedor:

```powershell
docker stop mi-curso-docker
docker rm mi-curso-docker
```

## Ejecutar con bind mount

Desde PowerShell, dentro de esta misma carpeta:

```powershell
docker run -d -p 8181:80 -v ${PWD}:/usr/share/nginx/html --name mi-curso-docker webdocker:1.0
```

Abrir <http://localhost:8181>. Al guardar cambios en `index.html`, `styles.css` o `script.js`, actualizar el navegador. No es necesario reconstruir la imagen.

> Nota: las habilidades asignadas a los integrantes son ejemplos editables. Deben ajustarse antes de la entrega si no representan las habilidades reales del equipo.
