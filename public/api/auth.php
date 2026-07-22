<?php
function usuarioActual($conexion)
{
    if (!isset($_SESSION['usuario_id'])) {
        return null;
    }
    $stmt = $conexion->prepare('SELECT id, nombre, email, rol FROM usuarios WHERE id = ?');
    $stmt->bind_param('i', $_SESSION['usuario_id']);
    $stmt->execute();
    return $stmt->get_result()->fetch_assoc();
}

function requerirLogin($conexion)
{
    $usuario = usuarioActual($conexion);
    if (!$usuario) {
        http_response_code(401);
        header('Content-Type: application/json');
        echo json_encode(['ok' => false, 'error' => 'Debes iniciar sesión']);
        exit;
    }
    return $usuario;
}

function requerirSuperadmin($conexion)
{
    $usuario = requerirLogin($conexion);
    if ($usuario['rol'] !== 'superadmin') {
        http_response_code(403);
        header('Content-Type: application/json');
        echo json_encode(['ok' => false, 'error' => 'No tienes permiso para hacer esto']);
        exit;
    }
    return $usuario;
}

function tokenCSRF()
{
    if (empty($_SESSION['csrf_token'])) {
        $_SESSION['csrf_token'] = bin2hex(random_bytes(32));
    }
    return $_SESSION['csrf_token'];
}

function verificarCSRF()
{
    $token = $_POST['csrf_token'] ?? '';
    if ($token === '' || !hash_equals($_SESSION['csrf_token'] ?? '', $token)) {
        http_response_code(403);
        header('Content-Type: application/json');
        echo json_encode(['ok' => false, 'error' => 'Token de seguridad inválido, recarga la página']);
        exit;
    }
}
