<?php
// Arranca la sesión con cookies seguras: HttpOnly (JS no puede leerla, protege
// contra robo de sesión vía XSS), Secure solo en producción (HTTPS), y
// SameSite=Lax (mitiga CSRF desde webs externas).
$esLocal = $_SERVER['SERVER_NAME'] === 'localhost';

session_set_cookie_params([
    'httponly' => true,
    'secure' => !$esLocal,
    'samesite' => 'Lax',
]);
session_start();
