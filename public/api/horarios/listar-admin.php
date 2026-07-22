<?php
header('Content-Type: application/json');
require __DIR__ . '/../sesion.php';
require __DIR__ . '/../db.php';
require __DIR__ . '/../auth.php';

requerirSuperadmin($conexion);

$resultado = $conexion->query(
    "SELECT id, fecha, hora, disponible FROM horarios WHERE fecha >= CURDATE() ORDER BY fecha, hora"
);

$horarios = [];
while ($fila = $resultado->fetch_assoc()) {
    $fila['disponible'] = (bool) $fila['disponible'];
    $horarios[] = $fila;
}

echo json_encode(['horarios' => $horarios]);
