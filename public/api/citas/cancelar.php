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
$citaId = (int) ($_POST['cita_id'] ?? 0);

$stmt = $conexion->prepare(
    'SELECT c.id, c.horario_id, h.fecha, h.hora FROM citas c
     JOIN horarios h ON h.id = c.horario_id
     WHERE c.id = ? AND c.usuario_id = ? AND c.estado = "confirmada"'
);
$stmt->bind_param('ii', $citaId, $usuario['id']);
$stmt->execute();
$cita = $stmt->get_result()->fetch_assoc();

if (!$cita) {
    http_response_code(404);
    echo json_encode(['ok' => false, 'error' => 'Cita no encontrada']);
    exit;
}

$stmt = $conexion->prepare('UPDATE citas SET estado = "cancelada" WHERE id = ?');
$stmt->bind_param('i', $citaId);
$stmt->execute();

$stmt = $conexion->prepare('UPDATE horarios SET disponible = TRUE WHERE id = ?');
$stmt->bind_param('i', $cita['horario_id']);
$stmt->execute();

$destinatario = 'info@tudominio.com';
$asunto = 'Clase cancelada';
$cuerpo = "Se ha cancelado una clase:\n\nFecha: {$cita['fecha']}\nHora: {$cita['hora']}\n\nAlumno: {$usuario['nombre']} ({$usuario['email']})";
$cabeceras = "From: web@tudominio.com\r\n";
mail($destinatario, $asunto, $cuerpo, $cabeceras);

echo json_encode(['ok' => true]);
