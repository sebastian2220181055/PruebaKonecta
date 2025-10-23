-- Tabla de roles
CREATE TABLE IF NOT EXISTS roles (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(50) NOT NULL UNIQUE
);

INSERT INTO roles (nombre) VALUES ('Administrador'), ('Asesor')
ON DUPLICATE KEY UPDATE nombre = nombre;

-- Tabla de usuarios
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(50) NOT NULL,
  correo VARCHAR(50) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  rol_id INT NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (rol_id) REFERENCES roles(id)
);

-- Tabla de ventas
CREATE TABLE IF NOT EXISTS ventas (
  id INT AUTO_INCREMENT PRIMARY KEY,
  producto ENUM('Credito de Consumo', 'Libranza Libre Inversión', 'Tarjeta de Credito') NOT NULL,
  cupo_solicitado VARCHAR(20) NOT NULL,
  franquicia ENUM('AMEX', 'VISA', 'MASTERCARD') NULL,
  tasa DECIMAL(5,2) NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  usuario_crea INT NOT NULL,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  usuario_actualiza INT NOT NULL,
  FOREIGN KEY (usuario_crea) REFERENCES users(id),
  FOREIGN KEY (usuario_actualiza) REFERENCES users(id)
);