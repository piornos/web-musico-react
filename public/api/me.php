<?php
header('Content-Type: application/json');
require __DIR__ . '/sesion.php';
require __DIR__ . '/db.php';
require __DIR__ . '/auth.php';

$usuario = null;
if (isset($_SESSION['usuario_id'])) {
    $stmt = $conexion->prepare('SELECT id, nombre, email, rol FROM usuarios WHERE id = ?');
    $stmt->bind_param('i', $_SESSION['usuario_id']);
    $stmt->execute();
    $usuario = $stmt->get_result()->fetch_assoc();
}

echo json_encode(['usuario' => $usuario, 'csrfToken' => tokenCSRF()]);
