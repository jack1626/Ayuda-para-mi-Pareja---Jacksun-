#  Proyecto de Estudio - Ayuda Examen

Este repositorio lo usaremos solo para practicar y que te sueltes un poco con GitHub bebé, después lo borro.

---

##  Integrantes / Usuarios
*(En estos espacios sueles poner a los integrantes de tu equipo)*

* **El amor de tu vida:** [owo] - [@jack1626](https://github.com/jack1626)
* **Usuario 2:** [Nombre Completo] - [@usuario_github_2](https://github.com/usuario_github_2)

---

##  Cómo clonar el repositorio en otro computador

Si vas a trabajar desde un equipo nuevo y necesitas descargar el proyecto por primera vez:

1. Abre la terminal (CMD, PowerShell o Git Bash) y ubícate en la carpeta donde guardarás el proyecto:
   ```bash
   cd Desktop
   ```
2. Clona el repositorio usando su enlace HTTPS:
   ```bash
   git clone https://github.com/TU_USUARIO/TU_REPOSITORIO.git
   ```
3. Entra a la carpeta descargada:
   ```bash
   cd TU_REPOSITORIO
   ```

---

##  Cómo subir y actualizar cambios hacia GitHub

Cada vez que agregues o modifiques archivos dentro de `apuntes` o `codigo`, abre la terminal dentro de la carpeta del proyecto y ejecuta estos pasos:

1. **Descarga los cambios recientes** que haya subido tu compañero antes de subir los tuyos (evita conflictos):
   ```bash
   git pull
   ```
2. **Prepara todos los archivos** nuevos o modificados para subirlos:
   ```bash
   git add .
   ```
3. **Guarda una versión (commit)** con un mensaje breve explicando qué hiciste:
   ```bash
   git commit -m "Descripción breve de los cambios realizados"
   ```
4. **Sube los cambios** al repositorio en GitHub:
   ```bash
   git push
   ```

---

##  Lenguajes y Tecnologías

Este proyecto consiste en un desarrollo web educativo estructurado con las siguientes tecnologías:

* **HTML5:** Estructura semántica (`nav`, `header`, `main`, `section`, `footer`), carrusel, tarjetas, listas (`ul`, `ol`) y tablas (`table`).
* **CSS3:** Diseño con Flexbox, barra fija (`sticky`), demostración visual del Modelo de Caja (`margin`, `border`, `padding`), transiciones (`:hover`) y animaciones (`@keyframes`).
* **JavaScript (JS):** Manipulación del DOM, eventos de clic y teclado (`keyup`), variables contadoras, creación dinámica de tarjetas y examen interactivo de 9 preguntas con calificación automática.

---

##  Mapa del Contenido

La estructura de archivos y carpetas dentro del repositorio se organiza de la siguiente manera:

```text
 TU_REPOSITORIO
 ┣  apuntes/
 ┃ ┗  Apuntes_HTML_CSS_JS.xlsx   # Libro Excel con resumen y 3 tablas de conceptos/comandos
 ┣  codigo/
 ┃ ┣  index.html                 # Estructura de la página interactiva de aprendizaje
 ┃ ┣  estilos.css                # Estilos visuales, modelo de caja y animaciones
 ┃ ┗  script.js                  # Lógica del carrusel, laboratorio JS y quiz de 9 preguntas
 ┗  README.md                    # Documentación general del repositorio
```