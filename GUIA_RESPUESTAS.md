# Guía resuelta — Contenedores con Docker

## Datos del equipo

**Nombre del equipo:** NovaStack

**Integrantes:**

- Alan Gadiel Aguilar Morales
- Juan Cristian Cruz Quispe
- Yostin Santiago Gabriel Torrez Nina

---

## Etapa 1 — Comandos básicos

| Comando | ¿Para qué sirve? |
|---|---|
| `docker --version` | Muestra la versión de Docker instalada. |
| `docker images` | Lista las imágenes almacenadas localmente en el equipo. |
| `docker ps` | Muestra únicamente los contenedores que se están ejecutando. |
| `docker ps -a` | Muestra todos los contenedores, incluidos los detenidos. |
| `docker pull IMAGEN` | Descarga una imagen desde un registro, normalmente Docker Hub. |
| `docker run IMAGEN` | Crea y ejecuta un contenedor a partir de una imagen. |
| `docker stop CONTENEDOR` | Detiene de forma controlada un contenedor en ejecución. |
| `docker start CONTENEDOR` | Inicia un contenedor que ya existe y está detenido. |
| `docker restart CONTENEDOR` | Detiene y vuelve a iniciar un contenedor. |
| `docker rm CONTENEDOR` | Elimina un contenedor detenido. No elimina su imagen. |
| `docker rmi IMAGEN` | Elimina una imagen local que no esté siendo usada por un contenedor. |
| `docker logs CONTENEDOR` | Muestra los registros de salida generados por un contenedor. |

### ¿Por qué `hello-world` aparece en `docker ps -a`, pero no en `docker ps`?

Porque `docker ps` muestra solamente los contenedores que continúan ejecutándose. El contenedor `hello-world` imprime un mensaje y su proceso principal termina inmediatamente; por eso queda en estado `Exited`. `docker ps -a` también incluye contenedores detenidos o finalizados.

---

## Etapa 4 — Dockerfile e imagen

### 4.1 Instrucciones del Dockerfile

| Instrucción | ¿Qué hace? | ¿Por qué se utiliza en esta práctica? |
|---|---|---|
| `FROM nginx:alpine` | Define `nginx:alpine` como imagen base. | Proporciona un servidor web Nginx ligero, ya configurado para servir archivos estáticos. |
| `COPY . /usr/share/nginx/html` | Copia el contenido del contexto de construcción al directorio indicado dentro de la imagen. | Coloca los archivos HTML, CSS y JavaScript en la carpeta que Nginx sirve por defecto. |
| `EXPOSE 80` | Documenta que la aplicación dentro del contenedor escucha en el puerto 80. | Informa cuál es el puerto interno utilizado por Nginx. Por sí sola no publica el puerto en Windows. |

### ¿Cuál es la función de `COPY`?

Su función es copiar los archivos del proyecto desde el contexto de construcción —el punto `.` del comando `docker build`— hacia `/usr/share/nginx/html` dentro de la imagen. De esa manera, Nginx puede encontrar y servir la página web.

### 4.2 Interpretación de `docker build -t webdocker:1.0 .`

| Elemento | Función |
|---|---|
| `docker build` | Construye una imagen usando el Dockerfile y el contexto indicado. |
| `-t` | Asigna un nombre y, opcionalmente, una etiqueta a la imagen. |
| `webdocker` | Es el nombre asignado a la imagen. |
| `:1.0` | Es la etiqueta o versión de la imagen. |
| `.` | Indica que la carpeta actual es el contexto de construcción y contiene el Dockerfile. |

### Entregable 4 — Registro de construcción

| Elemento | Resultado |
|---|---|
| Nombre de la imagen | `webdocker` |
| Versión | `1.0` |
| Imagen base | `nginx:alpine` |
| Puerto definido en el Dockerfile | `80` |
| Comando usado para construir | `docker build -t webdocker:1.0 .` |
| Resultado de `docker images` | Adjuntar la captura o copiar la fila donde aparezca `webdocker`, etiqueta `1.0`, su ID, fecha y tamaño reales. |

---

## Etapa 5 — Contenedor y puertos

### Primera ejecución

Comando:

```powershell
docker run -d -p 8080:80 --name mi-curso-docker webdocker:1.0
```

| Elemento | Valor |
|---|---|
| Puerto del equipo (host) | `8080` |
| Puerto del contenedor | `80` |
| Nombre del contenedor | `mi-curso-docker` |
| Imagen utilizada | `webdocker:1.0` |

### ¿Por qué se utiliza `8080:80` y no `80:8080`?

La sintaxis de `-p` es `PUERTO_DEL_EQUIPO:PUERTO_DEL_CONTENEDOR`. Nginx escucha en el puerto 80 dentro del contenedor; por eso se mapea el puerto 8080 de Windows hacia el 80 del contenedor. `80:8080` intentaría enviar tráfico del puerto 80 del equipo al puerto 8080 interno, donde en esta configuración Nginx no está escuchando.

### Cambio al puerto 8282

**¿Fue necesario modificar el Dockerfile?** No.

**¿Por qué?** Porque Nginx continúa escuchando en el puerto interno 80. Lo único que cambia es el puerto publicado en el equipo anfitrión, definido al crear el contenedor con `-p 8282:80`. La publicación de puertos es una configuración de ejecución del contenedor, no de construcción de la imagen.

---

## Etapa 6 — Bind mount

Comando ejecutado desde la carpeta del proyecto en PowerShell:

```powershell
docker run -d -p 8181:80 -v ${PWD}:/usr/share/nginx/html --name mi-curso-docker webdocker:1.0
```

| Parte | Función |
|---|---|
| `docker run` | Crea y ejecuta un nuevo contenedor a partir de una imagen. |
| `-d` | Ejecuta el contenedor en segundo plano o modo *detached*. |
| `-p 8181:80` | Publica el puerto 80 del contenedor en el puerto 8181 del equipo. |
| `-v` | Crea el montaje indicado por el argumento siguiente. |
| `${PWD}` | Representa la ruta absoluta de la carpeta actual en PowerShell; es el origen del montaje en Windows. |
| `/usr/share/nginx/html` | Es el destino dentro del contenedor y la carpeta desde la cual Nginx sirve el sitio. |
| `--name mi-curso-docker` | Asigna al contenedor el nombre `mi-curso-docker`. |
| `webdocker:1.0` | Indica la imagen y etiqueta usadas para crear el contenedor. |

### ¿Por qué el cambio hecho en Windows se visualiza sin reconstruir la imagen?

Porque el bind mount conecta directamente la carpeta actual de Windows con `/usr/share/nginx/html` dentro del contenedor. Mientras el contenedor está activo, Nginx lee los archivos montados desde el equipo anfitrión. Al guardar un cambio, el mismo archivo actualizado queda disponible dentro del contenedor; la copia incluida originalmente en la imagen queda temporalmente ocultada por el montaje.

---

## Comandos de ejecución, en orden

```powershell
docker --version
docker images
docker run hello-world
docker ps
docker ps -a

docker build -t webdocker:1.0 .
docker images

docker run -d -p 8080:80 --name mi-curso-docker webdocker:1.0
docker ps
docker logs mi-curso-docker

docker stop mi-curso-docker
docker rm mi-curso-docker
docker run -d -p 8282:80 --name mi-curso-docker webdocker:1.0

docker stop mi-curso-docker
docker rm mi-curso-docker
docker run -d -p 8181:80 -v ${PWD}:/usr/share/nginx/html --name mi-curso-docker webdocker:1.0
```

## Evidencias recomendadas

1. `docker --version` y `docker images` antes de comenzar.
2. Salida de `docker run hello-world`.
3. Diferencia entre `docker ps` y `docker ps -a`.
4. Página abierta directamente y captura de la carpeta del proyecto.
5. Repositorio con `README.md` visible.
6. Salida completa de `docker build -t webdocker:1.0 .`.
7. Fila de `webdocker:1.0` en `docker images`.
8. `http://localhost:8080` abierto y el contenedor en `docker ps`.
9. `http://localhost:8282` abierto después de cambiar el puerto.
10. `http://localhost:8181` antes y después de modificar un texto, sin reconstruir la imagen.

## Referencias oficiales

- Docker, “Dockerfile reference”: <https://docs.docker.com/reference/dockerfile/>
- Docker, “docker container run”: <https://docs.docker.com/reference/cli/docker/container/run/>
- Docker, “Bind mounts”: <https://docs.docker.com/engine/storage/bind-mounts/>
- Docker, “docker container ls”: <https://docs.docker.com/reference/cli/docker/container/ls/>
- Docker, “docker image”: <https://docs.docker.com/reference/cli/docker/image/>
