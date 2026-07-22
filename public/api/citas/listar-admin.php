<?php
header('Content-Type: application/json');
require __DIR__ . '/../sesion.php';
require __DIR__ . '/../db.php';
require __DIR__ . '/../auth.php';

requerirSuperadmin($conexion);

$resultado = $conexion->query(
    "SELECT c.id, h.fecha, h.hora, u.nombre, u.email
     FROM citas c
     JOIN horarios h ON h.id = c.horario_id
     JOIN usuarios u ON u.id = c.usuario_id
     WHERE c.estado = 'confirmada'
     ORDER BY h.fecha, h.hora"
);

$citas = [];
while ($fila = $resultado->fetch_assoc()) {
    $citas[] = $fila;
}

echo json_encode(['citas' => $citas]);
