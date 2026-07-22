<?php
// Detecta si estamos en local (XAMPP) o en producción, para usar las
// credenciales correctas en cada sitio sin tener que cambiar este archivo
// antes de cada subida. Sustituye los valores de producción por los tuyos.
if ($_SERVER['SERVER_NAME'] === 'localhost') {
    // Entorno local (XAMPP) — el usuario root no tiene contraseña.
    $host = 'localhost';
    $usuario = 'root';
    $password = '';
    $baseDatos = 'nombre_bd';
} else {
    // Entorno de producción — pon aquí los datos de tu hosting real.
    $host = 'localhost';
    $usuario = 'tu_usuario_bd';
    $password = 'tu_contraseña_bd';
    $baseDatos = 'nombre_bd';
}

$conexion = new mysqli($host, $usuario, $password, $baseDatos);

if ($conexion->connect_error) {
    http_response_code(500);
    header('Content-Type: application/json');
    echo json_encode(['ok' => false, 'error' => 'Error de conexión a la base de datos']);
    exit;
}

$conexion->set_charset('utf8mb4');
