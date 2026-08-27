<?php
try {
    $db = new PDO('sqlite:wp-content/database/.ht.sqlite');
    $options = $db->query("SELECT option_name, option_value FROM wp_options")->fetchAll(PDO::FETCH_ASSOC);
    echo "Options in SQLite Database:\n";
    foreach ($options as $opt) {
        echo "{$opt['option_name']}: {$opt['option_value']}\n";
    }
} catch (Exception $e) {
    echo "Error: " . $e->getMessage() . "\n";
}
