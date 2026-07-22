-- Esquema de base de datos para el sistema de usuarios y reservas.
-- Importa este archivo en phpMyAdmin (o el cliente MySQL que uses) dentro
-- de una base de datos vacía, y configura sus credenciales en public/api/db.php.

CREATE TABLE usuarios (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  rol ENUM('usuario', 'superadmin') NOT NULL DEFAULT 'usuario',
  intentos_fallidos INT NOT NULL DEFAULT 0,
  bloqueado_hasta DATETIME NULL,
  creado_en DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE horarios (
  id INT AUTO_INCREMENT PRIMARY KEY,
  fecha DATE NOT NULL,
  hora TIME NOT NULL,
  disponible BOOLEAN NOT NULL DEFAULT TRUE,
  creado_en DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE citas (
  id INT AUTO_INCREMENT PRIMARY KEY,
  horario_id INT NOT NULL,
  usuario_id INT NOT NULL,
  estado ENUM('confirmada', 'cancelada') NOT NULL DEFAULT 'confirmada',
  creado_en DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (horario_id) REFERENCES horarios(id),
  FOREIGN KEY (usuario_id) REFERENCES usuarios(id)
);

-- Para convertir un usuario ya registrado en superadmin (no se puede hacer
-- desde el registro público, por seguridad):
-- UPDATE usuarios SET rol = 'superadmin' WHERE email = 'tu@email.com';
