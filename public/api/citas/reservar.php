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

$usuario = requerirLogin($conexion);
$horarioId = (int) ($_POST['horario_id'] ?? 0);

$conexion->begin_transaction();

$stmt = $conexion->prepare('SELECT fecha, hora, disponible FROM horarios WHERE id = ? FOR UPDATE');
$stmt->bind_param('i', $horarioId);
$stmt->execute();
$horario = $stmt->get_result()->fetch_assoc();

if (!$horario || !$horario['disponible']) {
    $conexion->rollback();
    http_response_code(409);
    echo json_encode(['ok' => false, 'error' => 'Ese hueco ya no está disponible']);
    exit;
}

$stmt = $conexion->prepare('UPDATE horarios SET disponible = FALSE WHERE id = ?');
$stmt->bind_param('i', $horarioId);
$stmt->execute();

$stmt = $conexion->prepare('INSERT INTO citas (horario_id, usuario_id) VALUES (?, ?)');
$stmt->bind_param('ii', $horarioId, $usuario['id']);
$stmt->execute();

$conexion->commit();

$destinatario = 'info@tudominio.com';
$asunto = 'Nueva clase reservada';
$cuerpo = "Se ha reservado una clase:\n\nFecha: {$horario['fecha']}\nHora: {$horario['hora']}\n\nAlumno: {$usuario['nombre']} ({$usuario['email']})";
$cabeceras = "From: web@tudominio.com\r\n";
mail($destinatario, $asunto, $cuerpo, $cabeceras);

echo json_encode(['ok' => true]);
