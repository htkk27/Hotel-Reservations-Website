CREATE USER IF NOT EXISTS 'hotel_user'@'localhost' IDENTIFIED BY 'Hotel123!';

GRANT ALL PRIVILEGES ON hotel_booking.* TO 'hotel_user'@'localhost';

FLUSH PRIVILEGES;
