<?php
define('DB_HOST', 'localhost');
define('DB_NAME', 'test_db');
define('DB_USER', 'root');
define('DB_PASS', '');

function getDBConnection() {
    try {
        return new PDO("mysql:host=".DB_HOST.";dbname=".DB_NAME, DB_USER, DB_PASS);
    } catch (PDOException $e) {
        die("Database connection failed: " . $e->getMessage());
    }
}
