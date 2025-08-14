<!DOCTYPE html>
<html>
<head>
    <title>Products</title>
</head>
<body>
<h1>Products List</h1>
<ul>
    <?php foreach ($products as $p): ?>
        <li><?= htmlspecialchars($p['name']) ?> - $<?= htmlspecialchars($p['price']) ?></li>
    <?php endforeach; ?>
</ul>
</body>
</html>
