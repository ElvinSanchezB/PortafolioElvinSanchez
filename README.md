# Portafolio · Elvin Saúl Sánchez Bórquez

Portafolio interactivo de un estudiante de **Ingeniería en Ciberseguridad y Redes Inteligentes**.
Sitio estático hecho con HTML, CSS y JavaScript puro, sin dependencias ni rastreadores.

## Qué incluye

- **Inicio** con una red animada que reacciona al cursor y un acceso rápido a mi stack.
- **Sobre mí**: perfil, datos clave y habilidades blandas.
- **Tecnologías**: catálogo interactivo con filtros por área, buscador y enlaces a los proyectos donde se aplicó cada una.
- **Proyectos**: GeoLatido (destacado), Vino Monitor, CasaIoT, Meal Planner y los gráficos para transmisión en vivo, con filtros y fichas de detalle.
- **Trayectoria**: experiencia y formación académica.
- **Contacto**: correo, GitHub y un formulario que prepara el correo.
- Tema claro/oscuro, diseño responsivo y accesible.

## Seguridad del sitio

- Política de seguridad de contenido (CSP) estricta: solo se cargan scripts y estilos propios, sin código en línea.
- El contenido dinámico se genera con `textContent` (sin `innerHTML`), lo que evita XSS.
- Sin rastreadores ni servicios de terceros.

## Publicar en GitHub Pages

1. Crea un repositorio público llamado **`ElvinSanchezB.github.io`** (el nombre debe ser exactamente tu usuario + `.github.io`).
2. Sube el **contenido** de esta carpeta (`index.html`, `css/`, `js/`, `assets/`, `README.md`) a la raíz del repositorio:

   ```powershell
   cd C:\CV\portafolio
   git init
   git add .
   git commit -m "Portafolio inicial"
   git branch -M main
   git remote add origin https://github.com/ElvinSanchezB/ElvinSanchezB.github.io.git
   git push -u origin main
   ```

3. En GitHub entra a **Settings → Pages**, elige **Deploy from a branch**, rama `main` y carpeta `/ (root)`, y guarda.
4. En uno o dos minutos el sitio estará en **https://elvinsanchezb.github.io**.

## Personalizar

Todo el contenido está en **`js/data.js`**:

- **Foto**: guarda tu foto en `assets/` (por ejemplo `assets/foto.jpg`, cuadrada) y escribe `photo: "assets/foto.jpg"`.
- **CV en PDF**: exporta tu CV desde Word (Archivo → Exportar → PDF), guárdalo en `assets/` y escribe `cvPdf: "assets/CV_Elvin_Sanchez.pdf"`. Aparecerá el botón *Descargar CV*.
- **Enlaces de proyectos**: en cada proyecto llena `repo` (código en GitHub) y `demo` (sitio en línea) para que aparezcan los botones en su ficha.
- **Tecnologías**: en `technologies` puedes agregar o quitar tecnologías; el campo `projects` enlaza cada una con los proyectos donde la usaste.
- **Textos, experiencia y formación**: edítalos en el mismo archivo.

## Probar en tu computadora

Abre `index.html` con doble clic, o para probarlo igual que en GitHub Pages:

```powershell
cd C:\CV\portafolio
python -m http.server 8000
```

y visita http://localhost:8000.
