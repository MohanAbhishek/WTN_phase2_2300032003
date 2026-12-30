-- Initialize all 7 databases for Event Management and Ticket Booking System
CREATE DATABASE IF NOT EXISTS event_auth_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE DATABASE IF NOT EXISTS event_organizer_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE DATABASE IF NOT EXISTS event_catalog_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE DATABASE IF NOT EXISTS event_ticket_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE DATABASE IF NOT EXISTS event_payment_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE DATABASE IF NOT EXISTS event_checkin_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE DATABASE IF NOT EXISTS event_notification_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Create user and grant privileges across all databases
CREATE USER IF NOT EXISTS 'event_user'@'%' IDENTIFIED BY 'event_password';
GRANT ALL PRIVILEGES ON event_auth_db.* TO 'event_user'@'%';
GRANT ALL PRIVILEGES ON event_organizer_db.* TO 'event_user'@'%';
GRANT ALL PRIVILEGES ON event_catalog_db.* TO 'event_user'@'%';
GRANT ALL PRIVILEGES ON event_ticket_db.* TO 'event_user'@'%';
GRANT ALL PRIVILEGES ON event_payment_db.* TO 'event_user'@'%';
GRANT ALL PRIVILEGES ON event_checkin_db.* TO 'event_user'@'%';
GRANT ALL PRIVILEGES ON event_notification_db.* TO 'event_user'@'%';
FLUSH PRIVILEGES;
