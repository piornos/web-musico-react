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

$horarioId = (int) ($_POST['horario_id'] ?? 0);

$stmt = $conexion->prepare('SELECT disponible FROM horarios WHERE id = ?');
$stmt->bind_param('i', $horarioId);
$stmt->execute();
$horario = $stmt->get_result()->fetch_assoc();

if (!$horario) {
    http_response_code(404);
    echo json_encode(['ok' => false, 'error' => 'Hueco no encontrado']);
    exit;
}

if (!$horario['disponible']) {
    http_response_code(409);
    echo json_encode([
        'ok' => false,
        'error' => 'No puedes quitar un hueco ya reservado. Cancela la cita primero.',
    ]);
    exit;
}

$stmt = $conexion->prepare('DELETE FROM horarios WHERE id = ?');
$stmt->bind_param('i', $horarioId);

if ($stmt->execute()) {
    echo json_encode(['ok' => true]);
} else {
    http_response_code(500);
    echo json_encode(['ok' => false, 'error' => 'No se pudo quitar el hueco']);
}
