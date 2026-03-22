CREATE DATABASE IF NOT EXISTS tabla CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;
USE tabla;

CREATE TABLE IF NOT EXISTS persona_tipo (
    id INT NOT NULL AUTO_INCREMENT,
    codigo VARCHAR(20) NULL,
    descripcion VARCHAR(50) NULL,
    PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS persona_tipo_documento (
    id INT NOT NULL AUTO_INCREMENT,
    codigo VARCHAR(20) NOT NULL,
    descripcion VARCHAR(50) NOT NULL,
    PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS persona_tipo_sangre (
    id INT NOT NULL AUTO_INCREMENT,
    codigo VARCHAR(20) NULL,
    descripcion VARCHAR(50) NULL,
    PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS persona_tipo_sexo (
    id INT NOT NULL AUTO_INCREMENT,
    codigo VARCHAR(20) NULL,
    descripcion VARCHAR(50) NULL,
    PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS persona (
    id INT NOT NULL AUTO_INCREMENT,
    id_tipo_documento INT NOT NULL,
    id_persona_tipo INT NOT NULL,
    id_tipo_sexo INT NOT NULL,
    id_tipo_sangre INT NOT NULL,
    nombres VARCHAR(100) NULL,
    apellido_paterno VARCHAR(100) NULL,
    apellido_materno VARCHAR(100) NULL,
    direccion VARCHAR(300) NULL,
    telefono VARCHAR(30) NULL,
    user_create INT NOT NULL,
    user_update INT NULL,
    date_created TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
    date_update TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    KEY idx_persona_tipo_documento (id_tipo_documento),
    KEY idx_persona_tipo (id_persona_tipo),
    KEY idx_persona_tipo_sexo (id_tipo_sexo),
    KEY idx_persona_tipo_sangre (id_tipo_sangre),
    CONSTRAINT fk_persona_tipo_documento FOREIGN KEY (id_tipo_documento) REFERENCES persona_tipo_documento (id),
    CONSTRAINT fk_persona_tipo FOREIGN KEY (id_persona_tipo) REFERENCES persona_tipo (id),
    CONSTRAINT fk_persona_tipo_sexo FOREIGN KEY (id_tipo_sexo) REFERENCES persona_tipo_sexo (id),
    CONSTRAINT fk_persona_tipo_sangre FOREIGN KEY (id_tipo_sangre) REFERENCES persona_tipo_sangre (id)
);

CREATE TABLE IF NOT EXISTS api_error_log (
    id INT NOT NULL AUTO_INCREMENT,
    endpoint VARCHAR(300) NOT NULL,
    error_point VARCHAR(500) NOT NULL,
    error_message VARCHAR(2000) NOT NULL,
    stack_trace TEXT NULL,
    request_body LONGTEXT NULL,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id)
);

INSERT INTO persona_tipo (codigo, descripcion)
SELECT 'NAT', 'Natural'
WHERE NOT EXISTS (SELECT 1 FROM persona_tipo WHERE codigo = 'NAT');

INSERT INTO persona_tipo (codigo, descripcion)
SELECT 'JUR', 'Juridica'
WHERE NOT EXISTS (SELECT 1 FROM persona_tipo WHERE codigo = 'JUR');

INSERT INTO persona_tipo (codigo, descripcion)
SELECT 'EXT', 'Extranjero'
WHERE NOT EXISTS (SELECT 1 FROM persona_tipo WHERE codigo = 'EXT');

INSERT INTO persona_tipo_documento (codigo, descripcion)
SELECT 'DNI', 'Documento Nacional'
WHERE NOT EXISTS (SELECT 1 FROM persona_tipo_documento WHERE codigo = 'DNI');

INSERT INTO persona_tipo_documento (codigo, descripcion)
SELECT 'PAS', 'Pasaporte'
WHERE NOT EXISTS (SELECT 1 FROM persona_tipo_documento WHERE codigo = 'PAS');

INSERT INTO persona_tipo_documento (codigo, descripcion)
SELECT 'RUC', 'Registro Unico'
WHERE NOT EXISTS (SELECT 1 FROM persona_tipo_documento WHERE codigo = 'RUC');

INSERT INTO persona_tipo_documento (codigo, descripcion)
SELECT 'CE', 'Carnet Extranjeria'
WHERE NOT EXISTS (SELECT 1 FROM persona_tipo_documento WHERE codigo = 'CE');

INSERT INTO persona_tipo_sexo (codigo, descripcion)
SELECT 'M', 'Masculino'
WHERE NOT EXISTS (SELECT 1 FROM persona_tipo_sexo WHERE codigo = 'M');

INSERT INTO persona_tipo_sexo (codigo, descripcion)
SELECT 'F', 'Femenino'
WHERE NOT EXISTS (SELECT 1 FROM persona_tipo_sexo WHERE codigo = 'F');

INSERT INTO persona_tipo_sexo (codigo, descripcion)
SELECT 'O', 'Otro'
WHERE NOT EXISTS (SELECT 1 FROM persona_tipo_sexo WHERE codigo = 'O');

INSERT INTO persona_tipo_sangre (codigo, descripcion)
SELECT 'A+', 'A Positivo'
WHERE NOT EXISTS (SELECT 1 FROM persona_tipo_sangre WHERE codigo = 'A+');

INSERT INTO persona_tipo_sangre (codigo, descripcion)
SELECT 'A-', 'A Negativo'
WHERE NOT EXISTS (SELECT 1 FROM persona_tipo_sangre WHERE codigo = 'A-');

INSERT INTO persona_tipo_sangre (codigo, descripcion)
SELECT 'B+', 'B Positivo'
WHERE NOT EXISTS (SELECT 1 FROM persona_tipo_sangre WHERE codigo = 'B+');

INSERT INTO persona_tipo_sangre (codigo, descripcion)
SELECT 'O+', 'O Positivo'
WHERE NOT EXISTS (SELECT 1 FROM persona_tipo_sangre WHERE codigo = 'O+');

INSERT INTO persona_tipo_sangre (codigo, descripcion)
SELECT 'AB+', 'AB Positivo'
WHERE NOT EXISTS (SELECT 1 FROM persona_tipo_sangre WHERE codigo = 'AB+');
