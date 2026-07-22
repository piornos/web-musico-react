<?php
header('Content-Type: application/json');
require __DIR__ . '/../sesion.php';
require __DIR__ . '/../db.php';
require __DIR__ . '/../auth.php';

requerirSuperadmin($conexion);

$resultado = $conexion->query(
    "SELECT id, nombre, email, rol, creado_en FROM usuarios WHERE rol != 'superadmin' ORDER BY nombre"
);

$usuarios = [];
while ($fila = $resultado->fetch_assoc()) {
    $usuarios[] = $fila;
}

echo json_encode(['usuarios' => $usuarios]);
