CREATE TABLE IF NOT EXISTS users (
  id INT NOT NULL AUTO_INCREMENT,
  username VARCHAR(50) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  role VARCHAR(50) DEFAULT 'user',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id)
);

INSERT INTO users (username, password, role) VALUES
('prueba1', '$2b$10$vjTi0oAIzWR7IdsZ4DnqduOeJrYv2YBQGOsEktPPVXlu9AA3rSi5u', 'user'),
('prueba2', '$2b$10$UQ5ulwvqaIhAI4dOZ3Lu/esg3DxN59xexxCBfi.ScZ8FHCp7JPN7G', 'user');
