# Web Músico — React + PHP/MySQL

Plantilla de web para un músico/artista: página pública con biografía, escuela
de clases, galería y contacto, más un sistema completo de usuarios con
registro, login, roles (usuario/superadmin) y un calendario de reservas de
clases.

> Este repositorio es una versión genérica de un proyecto real, con los
> textos, fotos y datos personales sustituidos por contenido de relleno.
> Sustitúyelos por los tuyos antes de publicarlo.

## Stack

- **Frontend:** React 19 + Vite + React Router + Tailwind CSS 4 + Framer Motion
- **Backend:** PHP + MySQL (API REST sencilla, sin framework)
- **Autenticación:** sesiones PHP con cookies seguras, protección CSRF y
  bloqueo por fuerza bruta
- **SEO:** react-helmet-async, sitemap, robots.txt, datos estructurados
  Schema.org

## Funcionalidades

- Páginas públicas: Biografía, Escuela, Proyecto/Serie, Galería, Contacto
- Formulario de contacto (envío de email vía PHP `mail()`)
- Registro e inicio de sesión de usuarios
- Calendario de reservas: el superadmin abre huecos (día + hora), los
  usuarios registrados reservan una clase
- Panel de usuario: historial de clases (confirmada/finalizada/cancelada)
- Panel de superadmin (con pestañas): gestión de huecos, listado de todas
  las reservas, listado de usuarios con historial individual
- Aviso de cookies (banner de consentimiento) + página de política de cookies
- Meta tags Open Graph, sitemap y robots.txt

## Requisitos

- Node.js 18+ y npm
- Un servidor con PHP 8+ y MySQL/MariaDB (por ejemplo, [XAMPP](https://www.apachefriends.org/) en local)

## Instalación en local

1. Clona el repositorio dentro de la carpeta `htdocs` de tu XAMPP (o la
   carpeta que sirva tu Apache local):

   ```bash
   git clone <url-de-tu-repo> nombre-carpeta
   cd nombre-carpeta
   npm install
   ```

2. Arranca **Apache** y **MySQL** desde el panel de control de XAMPP.

3. Crea una base de datos vacía (por ejemplo `nombre_bd`) en phpMyAdmin
   (`http://localhost/phpmyadmin`), entra en ella, ve a la pestaña **SQL**, y
   pega el contenido de [`database.sql`](./database.sql) para crear las
   tablas.

4. Edita `public/api/db.php` y ajusta el nombre de la base de datos si has
   usado uno distinto de `nombre_bd`.

5. Arranca el servidor de desarrollo:

   ```bash
   npm run dev
   ```

   Abre `http://localhost:5173`. Las llamadas a `/api/*` y `/contact.php` se
   redirigen automáticamente (vía el proxy configurado en `vite.config.js`)
   hacia Apache en `http://localhost/nombre-carpeta/public`, así que Apache
   debe estar sirviendo el proyecto desde esa ruta.

6. Para convertir tu primer usuario en superadmin: regístrate normalmente
   desde la web y luego, en phpMyAdmin, edita su fila en la tabla `usuarios`
   cambiando `rol` de `usuario` a `superadmin`.

## Build de producción

```bash
npm run build
```

Esto genera la carpeta `dist/` con la web ya compilada (HTML/CSS/JS
optimizados, más los archivos PHP de `public/api/` copiados tal cual). Sube
**el contenido** de `dist/` a la carpeta pública de tu hosting, junto con el
`.htaccess` incluido (necesario para que funcionen las rutas de React
Router y el bloqueo de acceso directo a los archivos PHP internos).

## Personalización

- Textos y fotos de cada página: `src/pages/`
- Nombre del artista y enlaces del menú: `src/components/Navbar.jsx` y
  `src/components/Footer.jsx`
- Redes sociales y email de contacto: `src/pages/Contacto.jsx`
- Colores/tipografías: Tailwind config inline en `src/index.css` (bloque
  `@theme`)
- Meta tags SEO por página: bloque `<Helmet>` al principio de cada archivo
  en `src/pages/`

## Estructura del backend (`public/api/`)

```
api/
├── db.php              # Conexión a la base de datos
├── auth.php            # Helpers de sesión, roles y CSRF
├── sesion.php          # Arranque de sesión con cookies seguras
├── login.php / register.php / logout.php / me.php
├── citas/               # Reservar, cancelar, listar citas
├── horarios/             # Crear, listar y eliminar huecos (superadmin)
└── usuarios/             # Listado de usuarios e historial (superadmin)
```

## Licencia

Libre para usar y modificar como plantilla de partida para tu propio proyecto.
