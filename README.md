
# 🪑 Catálogo de Muebles

Una solución web modular y dinámica para mostrar muebles organizados por categorías: **sala**, **comedor**, **dormitorio** y **oficina**. Este proyecto está diseñado para ser escalable, reutilizable y fácil de mantener, ideal para tiendas de muebles o catálogos digitales.

---

## 📸 Vista previa

> *(Agrega aquí una captura de pantalla del sitio o una demo en vivo si está disponible)*

---

## 📁 Estructura del Proyecto

```

catalogo-muebles/
├── public/                  # Archivos estáticos accesibles públicamente
│   ├── favicon.ico
│   ├── audio/               # Archivos de sonido (si se usan)
│   └── img/                 # Imágenes de productos
│       ├── sofa.webp
│       ├── escritorio.webp
│       └── ...
├── src/                     # Código fuente principal
│   ├── index.html           # Página principal
│   ├── styles.css           # Estilos globales
│   ├── script.js            # Lógica principal
│   ├── components/          # Componentes HTML reutilizables
│   │   ├── Header.html
│   │   ├── Footer.html
│   │   └── Carrito.html
│   ├── secciones/           # Secciones por categoría
│   │   ├── sala.html
│   │   ├── comedor.html
│   │   ├── dormitorio.html
│   │   └── oficina.html
│   ├── data/                # Datos estructurados
│   │   └── productos.json
│   └── utils/               # Funciones auxiliares
│       └── carrito.js
├── presentacion1.html       # Página descriptiva del proyecto
├── presentacion2.html       # Presentación Reveal.js
└── README.md                # Documentación del proyecto

---

- **public/**: Recursos estáticos como imágenes y sonidos.
- **src/**: Código fuente principal del sitio.
- **components/**: Componentes HTML reutilizables (Header, Footer, Carrito).
- **secciones/**: Páginas por categoría de muebles.
- **data/**: Archivo `productos.json` con los datos de los productos.
- **utils/**: Funciones auxiliares como la lógica del carrito.

---

## 🚀 Funcionalidades

- ✅ Carga dinámica de productos desde `productos.json` usando `fetch()`.
- ✅ Carrito de compras interactivo con totales en tiempo real.
- ✅ Componentes HTML reutilizables para encabezado, pie de página y carrito.
- ✅ Navegación modular por categorías.
- ✅ Diseño responsive para móviles y tablets.
- ✅ Presentación interactiva con Reveal.js (`presentacion2.html`).

---

## 🛠️ Tecnologías Utilizadas

- HTML5, CSS3, JavaScript (ES6)
- JSON para datos estructurados
- [Reveal.js](https://revealjs.com/) para presentaciones
- Diseño modular y desacoplado

---

## 📦 Instalación y Uso

1. Clona el repositorio:
   ```bash
   git clone https://github.com/tu-usuario/catalogo-muebles.git
   cd catalogo-muebles
   ```

2. Abre con Live Server o cualquier servidor local:
   - En VS Code: clic derecho en `index.html` → “Open with Live Server”
   - O usa:
     ```bash
     npx serve .
     ```

3. Navega a:
   ```
   http://localhost:3000/src/index.html
   ```

---

## 💡 Recomendaciones

- Mantén los componentes desacoplados para facilitar su mantenimiento.
- Considera migrar a un framework como **React** o **Vue** para mayor escalabilidad.
- Agrega filtros, búsqueda y panel de administración para enriquecer la experiencia.

---

## 👤 Autor

**Priscilo Pomachagua Durán**
Desarrollador Frontend apasionado por la web modular y el diseño limpio.

---

## 📄 Licencia

Este proyecto está licenciado bajo la **MIT License**.
Puedes usarlo, modificarlo y distribuirlo libremente.

---

Claro, aquí tienes una sección completa en formato Markdown, con título, contexto y estructura profesional, lista para copiar y pegar en tu README.md. He asumido que deseas una sección que explique cómo clonar y ejecutar el proyecto localmente, ya que es una práctica común y útil. Si tenías otro contenido en mente, dime y lo ajustamos.

```markdown
## 🚀 Clonación y ejecución local

Esta sección te guía paso a paso para clonar este repositorio y ejecutar el proyecto en tu entorno local. Ideal para desarrolladores que desean explorar, modificar o contribuir al código base de forma rápida y estructurada.

### 📦 Requisitos previos

Asegúrate de tener instalado lo siguiente:

- [Node.js](https://nodejs.org/) (v18 o superior)
- [Git](https://git-scm.com/)
- [pnpm](https://pnpm.io/) (recomendado para monorepositorios)

### 📥 Clonar el repositorio

```bash
git clone https://github.com/tu-usuario/tu-repositorio.git
cd tu-repositorio
```

### 📦 Instalar dependencias

```bash
pnpm install
```

> 💡 Si no tienes `pnpm` instalado, puedes hacerlo con:
> ```bash
> npm install -g pnpm
> ```

### ▶️ Ejecutar en desarrollo

```bash
pnpm dev
```

Esto iniciará el servidor de desarrollo en `http://localhost:3000`.

### 🧪 Ejecutar pruebas (opcional)

```bash
pnpm test
```
Aquí tienes una sección final profesional para tu `README.md`, con instrucciones de despliegue y créditos, todo en una sola copia lista para pegar:

```markdown
## 🚀 Despliegue y publicación

Este proyecto puede ser desplegado fácilmente en cualquier servidor estático o plataforma de hosting frontend. Aquí te mostramos cómo hacerlo paso a paso:

### 📦 Opción 1: Despliegue local

1. Asegúrate de haber clonado el repositorio y ejecutado el entorno local:
   ```bash
   git clone https://github.com/tu-usuario/catalogo-muebles.git
   cd catalogo-muebles
   pnpm install
   pnpm dev
   ```

2. Abre tu navegador en `http://localhost:3000`.

### ☁️ Opción 2: Despliegue en Vercel (recomendado)

1. Crea una cuenta en [vercel.com](https://vercel.com).
2. Importa tu repositorio desde GitHub.
3. Vercel detectará automáticamente el proyecto como estático.
4. Haz clic en **Deploy** y listo.

> También puedes usar GitHub Pages, Netlify o cualquier servicio que soporte HTML/CSS/JS estático.

---

## 🙌 Créditos y autoría

Este proyecto fue desarrollado por:

**Priscilo Pomachagua Durán**  
Gerente General de INVERSIONES MÚLTIPLES PUMA S.R.L.  
Arquitecto técnico especializado en automatización industrial, desarrollo web fullstack y sistemas energéticos avanzados.

🔗 [LinkedIn](https://www.linkedin.com/) · 🌐 [Sitio web profesional](https://tusitio.com) · ✉️ contacto@puma.pe

> Diseño modular, enfoque visual profesional y documentación optimizada para escaneabilidad y despliegue ágil.

---

¿Quieres que preparemos una versión en inglés, una tabla de agradecimientos o una sección de licencias? Puedo ayudarte a dejar este README listo para brillar en cualquier portafolio.

---



