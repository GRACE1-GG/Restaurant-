-- Schema for Restaurant Management
-- Run this in MySQL to create the schema matching Sequelize models

CREATE DATABASE IF NOT EXISTS `restaurant_management` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE `restaurant_management`;

CREATE TABLE `users` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `username` VARCHAR(255) NOT NULL,
  `email` VARCHAR(255) NOT NULL,
  `password` VARCHAR(255) NOT NULL,
  `role` ENUM('waiter','admin','boss') NOT NULL DEFAULT 'waiter',
  PRIMARY KEY (`id`),
  UNIQUE KEY `users_username_unique` (`username`),
  UNIQUE KEY `users_email_unique` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE `inventory` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `item_name` VARCHAR(255) NOT NULL,
  `quantity` FLOAT DEFAULT 0,
  `unit` VARCHAR(255),
  `min_stock_level` FLOAT DEFAULT 0,
  `supplier` VARCHAR(255),
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE `menu_items` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `name` VARCHAR(255) NOT NULL,
  `category` VARCHAR(255),
  `price` DECIMAL(10,2) NOT NULL,
  `description` TEXT,
  `image_url` VARCHAR(255),
  `available` TINYINT(1) NOT NULL DEFAULT 1,
  `inventory_id` INT DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `menu_items_inventory_id_idx` (`inventory_id`),
  CONSTRAINT `menu_items_ibfk_inventory` FOREIGN KEY (`inventory_id`) REFERENCES `inventory` (`id`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE `orders` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `table_number` VARCHAR(255),
  `waiter_id` INT DEFAULT NULL,
  `status` ENUM('pending','in_progress','completed','cancelled') NOT NULL DEFAULT 'pending',
  `total_amount` DECIMAL(10,2) DEFAULT 0,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `orders_waiter_id_idx` (`waiter_id`),
  CONSTRAINT `orders_ibfk_waiter` FOREIGN KEY (`waiter_id`) REFERENCES `users` (`id`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE `order_items` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `order_id` INT DEFAULT NULL,
  `menu_item_id` INT DEFAULT NULL,
  `quantity` INT DEFAULT 1,
  `price` DECIMAL(10,2) DEFAULT 0,
  PRIMARY KEY (`id`),
  KEY `order_items_order_id_idx` (`order_id`),
  KEY `order_items_menu_item_id_idx` (`menu_item_id`),
  CONSTRAINT `order_items_ibfk_order` FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `order_items_ibfk_menu` FOREIGN KEY (`menu_item_id`) REFERENCES `menu_items` (`id`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE `receipts` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `order_id` INT DEFAULT NULL,
  `receipt_number` VARCHAR(255),
  `payment_method` VARCHAR(255),
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `receipts_order_id_idx` (`order_id`),
  CONSTRAINT `receipts_ibfk_order` FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
