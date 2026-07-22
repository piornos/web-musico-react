<?php
header('Content-Type: application/json');
require __DIR__ . '/../sesion.php';
require __DIR__ . '/../db.php';
require __DIR__ . '/../auth.php';

$usuario = requerirLogin($conexion);

$stmt = $conexion->prepare(
    'SELECT c.id, h.fecha, h.hora, c.estado FROM citas c
     JOIN horarios h ON h.id = c.horario_id
     WHERE c.usuario_id = ?
     ORDER BY h.fecha DESC, h.hora DESC'
);
$stmt->bind_param('i', $usuario['id']);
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

echo json_encode(['citas' => $citas]);
