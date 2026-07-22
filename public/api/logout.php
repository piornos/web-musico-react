<?php
header('Content-Type: application/json');
require __DIR__ . '/sesion.php';
require __DIR__ . '/auth.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'Método no permitido']);
    exit;
}

verificarCSRF();

$_SESSION = [];
session_destroy();
echo json_encode(['ok' => true]);
