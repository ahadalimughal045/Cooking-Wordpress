<?php
try {
    $db = new PDO('sqlite:wp-content/database/.ht.sqlite');
    $db->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    
    $stmt = $db->prepare("UPDATE wp_options SET option_value = :val WHERE option_name = :name");
    
    $stmt->execute([':val' => 'http://localhost:8085', ':name' => 'siteurl']);
    $stmt->execute([':val' => 'http://localhost:8085', ':name' => 'home']);
    
    echo "Successfully updated siteurl and home to http://localhost:8000\n";
    
    // Double check
    $options = $db->query("SELECT option_name, option_value FROM wp_options WHERE option_name IN ('siteurl', 'home')")->fetchAll(PDO::FETCH_ASSOC);
    foreach ($options as $opt) {
        echo "{$opt['option_name']}: {$opt['option_value']}\n";
    }
} catch (Exception $e) {
    echo "Error: " . $e->getMessage() . "\n";
}
