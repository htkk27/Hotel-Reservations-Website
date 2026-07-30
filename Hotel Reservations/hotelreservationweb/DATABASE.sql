-- =========================
-- HOTEL BOOKING DATABASE
-- =========================
drop database if exists hotel_booking;
CREATE DATABASE hotel_booking
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE hotel_booking;

-- -------------------------
-- USERS
-- -------------------------
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  phone VARCHAR(30) NULL,
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- -------------------------
-- ROOMS
-- -------------------------
CREATE TABLE rooms (
  id INT AUTO_INCREMENT PRIMARY KEY,
  room_number VARCHAR(10) NOT NULL UNIQUE,
  type VARCHAR(50) NOT NULL,
  price_per_night DECIMAL(10,2) NOT NULL,
  max_guests INT NOT NULL DEFAULT 2,
  description VARCHAR(255) NULL,
  image_url VARCHAR(500) NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  
);

-- -------------------------
-- RESERVATIONS
-- -------------------------
CREATE TABLE reservations (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  room_id INT NOT NULL,
  check_in DATE NOT NULL,
  check_out DATE NOT NULL,
  status ENUM('pending','confirmed','cancelled') DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT fk_res_user
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,

  CONSTRAINT fk_res_room
    FOREIGN KEY (room_id) REFERENCES rooms(id) ON DELETE CASCADE
);

-- Helpful indexes
CREATE INDEX idx_reservations_user_id ON reservations(user_id);
CREATE INDEX idx_reservations_room_id ON reservations(room_id);
CREATE INDEX idx_reservations_dates ON reservations(check_in, check_out);

-- -------------------------
-- SAMPLE ROOMS (for demo)
-- -------------------------
INSERT INTO rooms (room_number, type, price_per_night, max_guests, description)
VALUES
('101','Single',55.00,1,'Άνετο μονόκλινο δωμάτιο για ξεκούραση και ηρεμία.'),
('201','Double',75.00,2,'Δίκλινο δωμάτιο με διπλό κρεβάτι και άνετο χώρο.'),
('301','Triple',95.00,3,'Ιδανικό για οικογένεια ή παρέα, με επιπλέον κρεβάτι και θέα την παραλία στο Αργοστόλι.'),
('401','Suite',140.00,4,'Σουίτα με περισσότερη άνεση, καθιστικό και premium εμπειρία.');

-- -------------------------
-- QUICK CHECKS
-- -------------------------
SELECT * FROM users;
SELECT * FROM rooms;
SELECT * FROM reservations;
