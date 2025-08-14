<?php
require_once __DIR__ . '/../../config/config.php';
require_once __DIR__ . '/../Models/Product.php';

class ProductController {
    public function index() {
        $product = new Product();
        $products = $product->all();
        require __DIR__ . '/../Views/products/index.php';
    }
}
