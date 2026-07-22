<?php
header('Content-Type: application/json');
require __DIR__ . '/../db.php';

$resultado = $conexion->query(
    "SELECT id, fecha, hora FROM horarios WHERE disponible = TRUE AND fecha >= CURDATE() ORDER BY fecha, hora"
);

$horarios = [];
while ($fila = $resultado->fetch_assoc()) {
    $horarios[] = $fila;
}

echo json_encode(['horarios' => $horarios]);
