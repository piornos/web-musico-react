<?php
header('Content-Type: application/json');
require __DIR__ . '/sesion.php';
require __DIR__ . '/db.php';
require __DIR__ . '/auth.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'Método no permitido']);
    exit;
}

verificarCSRF();

$email = trim($_POST['email'] ?? '');
$password = $_POST['password'] ?? '';

$stmt = $conexion->prepare(
    'SELECT id, password_hash, intentos_fallidos, bloqueado_hasta FROM usuarios WHERE email = ?'
);
$stmt->bind_param('s', $email);
$stmt->execute();
$usuario = $stmt->get_result()->fetch_assoc();

if ($usuario && $usuario['bloqueado_hasta'] && new DateTime($usuario['bloqueado_hasta']) > new DateTime()) {
    http_response_code(429);
    echo json_encode([
        'ok' => false,
        'error' => 'Demasiados intentos fallidos. Inténtalo de nuevo en unos minutos.',
    ]);
    exit;
}

if (!$usuario || !password_verify($password, $usuario['password_hash'])) {
    if ($usuario) {
        $intentos = $usuario['intentos_fallidos'] + 1;
        $bloqueo = $intentos >= 5 ? (new DateTime('+15 minutes'))->format('Y-m-d H:i:s') : null;
        $stmt = $conexion->prepare(
            'UPDATE usuarios SET intentos_fallidos = ?, bloqueado_hasta = ? WHERE id = ?'
        );
        $stmt->bind_param('isi', $intentos, $bloqueo, $usuario['id']);
        $stmt->execute();
    }
    http_response_code(401);
    echo json_encode(['ok' => false, 'error' => 'Email o contraseña incorrectos']);
    exit;
}

$stmt = $conexion->prepare(
    'UPDATE usuarios SET intentos_fallidos = 0, bloqueado_hasta = NULL WHERE id = ?'
);
$stmt->bind_param('i', $usuario['id']);
$stmt->execute();

session_regenerate_id(true);
$_SESSION['usuario_id'] = $usuario['id'];
echo json_encode(['ok' => true]);
