-- -- =====================================
-- -- Schema MVP Pádel - Turnos abiertos y cerrados
-- -- =====================================

-- -- -------------------------
-- -- Tabla Usuario
-- -- -------------------------
-- CREATE TABLE Usuario (
--     id_usuario INT AUTO_INCREMENT PRIMARY KEY,
--     email VARCHAR(255) NOT NULL UNIQUE,
--     contrasena VARCHAR(255) NOT NULL,
--     rol ENUM('jugador','club','admin') NOT NULL,
--     fecha_registro DATETIME DEFAULT CURRENT_TIMESTAMP
-- ) ENGINE=InnoDB;

-- -- -------------------------
-- -- Tabla Jugador
-- -- -------------------------
-- CREATE TABLE Jugador (
--     id_jugador INT AUTO_INCREMENT PRIMARY KEY,
--     id_usuario INT NOT NULL UNIQUE,
--     nombre VARCHAR(255) NOT NULL,
--     categoria VARCHAR(50),
--     posicion VARCHAR(50),
--     foto_perfil VARCHAR(255),
--     CONSTRAINT fk_jugador_usuario FOREIGN KEY (id_usuario) REFERENCES Usuario(id_usuario) ON DELETE CASCADE
-- ) ENGINE=InnoDB;

-- -- -------------------------
-- -- Tabla Club
-- -- -------------------------
-- CREATE TABLE Club (
--     id_club INT AUTO_INCREMENT PRIMARY KEY,
--     id_usuario INT NOT NULL UNIQUE,
--     nombre_club VARCHAR(255) NOT NULL,
--     direccion VARCHAR(255),
--     telefono_contacto VARCHAR(50),
--     precio_hora DECIMAL(10,2),
--     reglas_basicas TEXT,
--     CONSTRAINT fk_club_usuario FOREIGN KEY (id_usuario) REFERENCES Usuario(id_usuario) ON DELETE CASCADE
-- ) ENGINE=InnoDB;

-- -- -------------------------
-- -- Tabla Cancha
-- -- -------------------------
-- CREATE TABLE Cancha (
--     id_cancha INT AUTO_INCREMENT PRIMARY KEY,
--     id_club INT NOT NULL,
--     nombre_cancha VARCHAR(100) NOT NULL,
--     tipo VARCHAR(50) COMMENT 'Ej: Blindex, Cemento, Cesped Sintético',
--     CONSTRAINT fk_cancha_club FOREIGN KEY (id_club) REFERENCES Club(id_club) ON DELETE CASCADE,
--     CONSTRAINT uq_cancha_nombre UNIQUE (id_club, nombre_cancha)
-- ) ENGINE=InnoDB;

-- -- -------------------------
-- -- Tabla Turno
-- -- -------------------------
-- CREATE TABLE Turno (
--     id_turno INT AUTO_INCREMENT PRIMARY KEY,
--     id_cancha INT NOT NULL,
--     fecha DATE NOT NULL,
--     hora_inicio TIME NOT NULL,
--     hora_fin TIME NOT NULL,
--     tipo ENUM('cerrado','abierto') NOT NULL DEFAULT 'cerrado',
--     slots_total INT DEFAULT 2, -- Número total de slots si es abierto
--     CONSTRAINT fk_turno_cancha FOREIGN KEY (id_cancha) REFERENCES Cancha(id_cancha) ON DELETE CASCADE,
--     CONSTRAINT uq_turno_disponibilidad UNIQUE (id_cancha, fecha, hora_inicio)
-- ) ENGINE=InnoDB;

-- -- -------------------------
-- -- Tabla Reserva
-- -- -------------------------
-- CREATE TABLE Reserva (
--     id_reserva INT AUTO_INCREMENT PRIMARY KEY,
--     id_turno INT NOT NULL,
--     id_jugador INT, -- Nullable para reservas manuales
--     slot INT, -- Indica el slot que ocupa el jugador en turnos abiertos
--     fecha_reserva DATETIME DEFAULT CURRENT_TIMESTAMP,
--     estado ENUM('activa','cancelada') DEFAULT 'activa',
--     origen ENUM('manual','jugador') NOT NULL,
--     CONSTRAINT uq_reserva_turno_slot UNIQUE (id_turno, slot), -- evita duplicar slot
--     CONSTRAINT fk_reserva_turno FOREIGN KEY (id_turno) REFERENCES Turno(id_turno) ON DELETE CASCADE,
--     CONSTRAINT fk_reserva_jugador FOREIGN KEY (id_jugador) REFERENCES Jugador(id_jugador) ON DELETE CASCADE
-- ) ENGINE=InnoDB;

-- -- -------------------------
-- -- Tabla Horario_Club
-- -- -------------------------

-- CREATE TABLE Horario_Club (
--     id_horario INT AUTO_INCREMENT PRIMARY KEY,
--     id_club INT NOT NULL,
--     dia_semana ENUM('Lunes','Martes','Miércoles','Jueves','Viernes','Sábado','Domingo') NOT NULL,
--     hora_inicio TIME NOT NULL,
--     hora_fin TIME NOT NULL,
--     duracion_turno INT NOT NULL COMMENT 'Duración de cada turno en minutos',
--     tipo_turno ENUM('cerrado','abierto') NOT NULL DEFAULT 'cerrado',
--     slots INT DEFAULT 2 COMMENT 'Número de slots si es abierto',
--     CONSTRAINT fk_horario_club FOREIGN KEY (id_club) REFERENCES Club(id_club) ON DELETE CASCADE
-- ) ENGINE=InnoDB;

-- -- Usuarios
-- INSERT INTO Usuario (email, contrasena, rol) VALUES
-- ('juan@mail.com','pass123','jugador'),
-- ('maria@mail.com','pass123','jugador'),
-- ('pedro@mail.com','pass123','jugador'),
-- ('club1@mail.com','pass123','club'),
-- ('club2@mail.com','pass123','club'),
-- ('admin@mail.com','admin123','admin');

-- -- Jugadores
-- INSERT INTO Jugador (id_usuario, nombre, categoria, posicion) VALUES
-- (1,'Juan Perez','5ta','Drive'),
-- (2,'Maria Lopez','4ta','Reves'),
-- (3,'Pedro Gomez','6ta','Drive');

-- -- Clubes
-- INSERT INTO Club (id_usuario, nombre_club, direccion, telefono_contacto, precio_hora, reglas_basicas) VALUES
-- (4,'Club Padel Paraná','Calle Falsa 123','03452-123456',1500.00,'Reglas básicas de ejemplo'),
-- (5,'Club Concordia Padel','Av. Siempre Viva 456','0345-4441234',2000.00,'Se juega a 2 sets');

-- -- Canchas
-- INSERT INTO Cancha (id_club, nombre_cancha, tipo) VALUES
-- (1,'Cancha 1','Cesped Sintético'),
-- (1,'Cancha 2','Blindex'),
-- (2,'Cancha Central','Cemento'),
-- (2,'Cancha Techada','Blindex');

-- -- Turnos (cerrados y abiertos)
-- INSERT INTO Turno (id_cancha, fecha, hora_inicio, hora_fin, tipo, slots_total) VALUES
-- (1,'2025-09-30','10:00:00','11:00:00','cerrado',1),
-- (1,'2025-09-30','11:00:00','12:00:00','abierto',4),
-- (2,'2025-09-30','09:00:00','10:00:00','abierto',2),
-- (3,'2025-10-01','17:00:00','18:00:00','cerrado',1),
-- (4,'2025-10-01','18:00:00','19:00:00','abierto',4);

-- -- Reservas
-- -- Turno cerrado reservado
-- INSERT INTO Reserva (id_turno, id_jugador, estado, origen) VALUES
-- (1,1,'activa','jugador');

-- -- Turno abierto con slots ocupados
-- INSERT INTO Reserva (id_turno, id_jugador, slot, estado, origen) VALUES
-- (2,1,1,'activa','jugador'),
-- (2,2,2,'activa','jugador'),
-- (2,3,3,'cancelada','jugador'); -- Cancelada, deja libre el slot

-- -- Reserva manual de administrador
-- INSERT INTO Reserva (id_turno, id_jugador, slot, estado, origen) VALUES
-- (3,NULL,1,'activa','manual');

-- -- Horarios de los clubes
-- INSERT INTO Horario_Club (id_club, dia_semana, hora_inicio, hora_fin, duracion_turno, tipo_turno, slots) VALUES
-- (1, 'Lunes', '09:00:00', '13:00:00', 60, 'cerrado', 1),
-- (1, 'Lunes', '17:00:00', '21:00:00', 60, 'abierto', 4),
-- (2, 'Sábado', '08:00:00', '12:00:00', 60, 'abierto', 4),
-- (2, 'Domingo', '14:00:00', '18:00:00', 60, 'cerrado', 1);

-- /*
-- select * from Usuario

-- select * from Club

-- select * from Cancha

-- select * from Horario_Club 

-- select * from Jugador j 

-- select * from Turno

-- select * from Reserva r 

-- */