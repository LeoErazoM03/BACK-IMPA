-- Create database and ensure `appuser` has access
CREATE DATABASE IF NOT EXISTS `mi_base_de_datos` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
GRANT ALL PRIVILEGES ON `mi_base_de_datos`.* TO 'appuser'@'localhost';
FLUSH PRIVILEGES;
