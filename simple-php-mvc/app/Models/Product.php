<?php
class Product {
    private $db;

    public function __construct() {
        $this->db = getDBConnection();
    }

    public function all() {
        $stmt = $this->db->query("SELECT * FROM products");
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }
}
