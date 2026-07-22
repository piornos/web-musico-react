<?php
header('Content-Type: application/json');
require __DIR__ . '/../sesion.php';
require __DIR__ . '/../db.php';
require __DIR__ . '/../auth.php';

requerirSuperadmin($conexion);

$usuarioId = (int) ($_GET['usuario_id'] ?? 0);

$stmt = $conexion->prepare('SELECT id, nombre, email FROM usuarios WHERE id = ?');
$stmt->bind_param('i', $usuarioId);
$stmt->execute();
$usuario = $stmt->get_result()->fetch_assoc();

if (!$usuario) {
    http_response_code(404);
    echo json_encode(['ok' => false, 'error' => 'Usuario no encontrado']);
    exit;
}

$stmt = $conexion->prepare(
    'SELECT c.id, h.fecha, h.hora, c.estado FROM citas c
     JOIN horarios h ON h.id = c.horario_id
     WHERE c.usuario_id = ?
     ORDER BY h.fecha DESC, h.hora DESC'
);
$stmt->bind_param('i', $usuarioId);
$stmt->execute();
$resultado = $stmt->get_result();

$ahora = new DateTime();
$citas = [];
while ($fila = $resultado->fetch_assoc()) {
    if ($fila['estado'] === 'cancelada') {
        $fila['estado_mostrado'] = 'cancelada';
    } else {
        $fechaHora = new DateTime($fila['fecha'] . ' ' . $fila['hora']);
        $fila['estado_mostrado'] = $fechaHora < $ahora ? 'finalizada' : 'confirmada';
    }
    $citas[] = $fila;
}

echo json_encode(['usuario' => $usuario, 'citas' => $citas]);
