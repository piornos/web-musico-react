<?php
header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'Método no permitido']);
    exit;
}

$nombre = trim($_POST['nombre'] ?? '');
$email = trim($_POST['email'] ?? '');
$mensaje = trim($_POST['mensaje'] ?? '');

if ($nombre === '' || $mensaje === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Datos inválidos']);
    exit;
}

// Evita inyección de cabeceras de correo a través del campo email
$emailSeguro = str_replace(["\r", "\n"], '', $email);

$destinatario = 'info@tudominio.com';
$asunto = 'Nuevo mensaje de contacto desde la web';
$cuerpo = "Nombre: $nombre\nEmail: $emailSeguro\n\nMensaje:\n$mensaje";
$cabeceras = "From: web@tudominio.com\r\nReply-To: $emailSeguro\r\n";

$enviado = mail($destinatario, $asunto, $cuerpo, $cabeceras);

if ($enviado) {
    echo json_encode(['ok' => true]);
} else {
    http_response_code(500);
    echo json_encode(['ok' => false, 'error' => 'No se pudo enviar el correo']);
}
