<?php
header('Content-Type: application/json');
require __DIR__ . '/../sesion.php';
require __DIR__ . '/../db.php';
require __DIR__ . '/../auth.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'Método no permitido']);
    exit;
}

verificarCSRF();
requerirSuperadmin($conexion);

$fecha = $_POST['fecha'] ?? '';
$hora = $_POST['hora'] ?? '';

if ($fecha === '' || $hora === '') {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Fecha y hora son obligatorias']);
    exit;
}

$stmt = $conexion->prepare('INSERT INTO horarios (fecha, hora) VALUES (?, ?)');
$stmt->bind_param('ss', $fecha, $hora);

if ($stmt->execute()) {
    echo json_encode(['ok' => true]);
} else {
    http_response_code(500);
    echo json_encode(['ok' => false, 'error' => 'No se pudo crear el hueco']);
}
