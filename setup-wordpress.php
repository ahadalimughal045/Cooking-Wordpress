<?php
/**
 * Setup WordPress Cooking Site
 * Programmatically installs WP, switches to Astra, and populates recipe content with custom metadata.
 */

// Define installer mode
define( 'WP_INSTALLING', true );

// Load WordPress bootstrap
$wp_load = __DIR__ . '/wp-load.php';
if ( ! file_exists( $wp_load ) ) {
    die( "Error: wp-load.php not found. Please run this script in your WordPress root directory.\n" );
}

require_once $wp_load;
require_once ABSPATH . 'wp-admin/includes/upgrade.php';
require_once ABSPATH . 'wp-admin/includes/image.php';
require_once ABSPATH . 'wp-admin/includes/file.php';
require_once ABSPATH . 'wp-admin/includes/media.php';

// Helper to sideload image and set featured image
function add_featured_image_from_url( $url, $post_id, $slug ) {
    // Check if post already has a thumbnail
    if ( has_post_thumbnail( $post_id ) ) {
        return get_post_thumbnail_id( $post_id );
    }

    // Download the file to a temp file
    $tmp = download_url( $url );
    if ( is_wp_error( $tmp ) ) {
        return $tmp;
    }
    
    // Construct the file array for sideloading
    $file_array = array(
        'name'     => $slug . '.jpg',
        'tmp_name' => $tmp
    );
    
    // Upload it to WordPress Media library
    $attach_id = media_handle_sideload( $file_array, $post_id );
    
    // If error, clean up temp file and return
    if ( is_wp_error( $attach_id ) ) {
        @unlink( $tmp );
        return $attach_id;
    }
    
    // Set post thumbnail
    set_post_thumbnail( $post_id, $attach_id );
    return $attach_id;
}

echo "Bootstrapping database installation...\n";

// 1. Run WordPress installation if not already installed
if ( ! is_blog_installed() ) {
    echo "Installing WordPress core...\n";
    wp_install(
        'GustoBites | Premium Cooking Blog',  // Site Title
        'admin',                             // Admin Username
        'admin@gustobites.com',              // Admin Email
        true,                                // Public
        '',                                  // Deprecated
        'admin123',                          // Admin Password
        'en_US'                              // Language
    );
    echo "WordPress core installed successfully!\n";
    echo "Username: admin\n";
    echo "Password: admin123\n";
} else {
    echo "WordPress is already installed.\n";
}

// Flush cache and reload WordPress core context out of install mode
wp_cache_flush();
define( 'WP_INSTALLING_COMPLETED', true );

// 2. Switch theme to Astra
echo "Activating Astra theme...\n";
switch_theme( 'astra' );
echo "Theme active: " . get_option( 'current_theme' ) . "\n";

// 3. Clear default dummy content
echo "Clearing default dummy content...\n";
// Delete Hello World post
$hello_post = get_page_by_path( 'hello-world', OBJECT, 'post' );
if ( $hello_post ) {
    wp_delete_post( $hello_post->ID, true );
}
// Delete Sample Page
$sample_page = get_page_by_path( 'sample-page', OBJECT, 'page' );
if ( $sample_page ) {
    wp_delete_post( $sample_page->ID, true );
}

// 4. Create Pages if they don't exist
$pages = [
    [
        'title' => 'About Us',
        'slug' => 'about',
        'content' => "<!-- wp:paragraph -->\n<p>Welcome to GustoBites! We believe that cooking is more than just feeding yourself—it is a creative, therapeutic, and connecting experience. Our mission is to provide home cooks of all skill levels with delicious, chef-tested, and approachable recipes.</p>\n<!-- /wp:paragraph -->\n\n<!-- wp:heading -->\n<h2>Our Philosophy</h2>\n<!-- /wp:heading -->\n<!-- wp:paragraph -->\n<p>We believe in fresh ingredients, clear step-by-step instructions, and accessible culinary tools. Whether you are learning to poach your first egg, baking a classic tiramisu for a family gathering, or searing a quick Tuscan salmon on a busy weeknight, GustoBites is here to support you.</p>\n<!-- /wp:paragraph -->"
    ],
    [
        'title' => 'Contact Us',
        'slug' => 'contact',
        'content' => "<!-- wp:paragraph -->\n<p>Have a question about a recipe, feedback, or a business inquiry? We'd love to hear from you!</p>\n<!-- /wp:paragraph -->\n\n<!-- wp:paragraph -->\n<p><strong>Email Us:</strong> hello@gustobites.com<br><strong>Support Line:</strong> +1 (555) 234-5678<br><strong>Kitchen Location:</strong> 123 Culinary Court, New York, NY 10001</p>\n<!-- /wp:paragraph -->"
    ],
    [
        'title' => 'Privacy Policy',
        'slug' => 'privacy-policy',
        'content' => "<!-- wp:paragraph -->\n<p>At GustoBites, we take your privacy seriously. We only collect basic statistics to help improve our recipes and services. We do not sell or share your personal data with third parties.</p>\n<!-- /wp:paragraph -->"
    ],
    [
        'title' => 'Terms & Conditions',
        'slug' => 'terms-conditions',
        'content' => "<!-- wp:paragraph -->\n<p>Welcome to GustoBites. By accessing this website, you agree to comply with our terms of service, which include using our recipes for personal use and respecting our copyright on recipe texts and food photography.</p>\n<!-- /wp:paragraph -->"
    ]
];

foreach ( $pages as $page ) {
    $existing = get_page_by_path( $page['slug'], OBJECT, 'page' );
    if ( ! $existing ) {
        echo "Creating page: {$page['title']}...\n";
        wp_insert_post([
            'post_title' => $page['title'],
            'post_name' => $page['slug'],
            'post_content' => $page['content'],
            'post_status' => 'publish',
            'post_type' => 'page'
        ]);
    }
}

// 5. Create cooking blog posts with full metadata
$blogs = [
  [
    'title' => 'Creamy Garlic Tuscan Salmon',
    'slug' => 'creamy-garlic-tuscan-salmon',
    'category' => 'Main Course',
    'author' => 'Chef Isabella',
    'readTime' => 6,
    'difficulty' => 'Medium',
    'prepTime' => 10,
    'cookTime' => 15,
    'servings' => 4,
    'calories' => 480,
    'likes' => 42,
    'excerpt' => 'An incredibly rich, creamy, and flavorful salmon dish that feels like it came from an Italian restaurant. Cooked with garlic, spinach, sun-dried tomatoes, and parmesan cheese.',
    'content' => "<!-- wp:paragraph -->\n<p>There's nothing quite like a meal that feels luxurious but takes less than 30 minutes to make. Creamy Garlic Tuscan Salmon is my go-to for weeknight date nights or when I want to impress family guests. The magic lies in the skillet fond—those delicious browned bits left by the salmon—which blends into the garlic, heavy cream, and Parmesan to form an exquisite, rich gravy.</p>\n<!-- /wp:paragraph -->\n\n<!-- wp:heading -->\n<h2>Ingredients</h2>\n<!-- /wp:heading -->\n<!-- wp:list -->\n<ul><li>4 salmon fillets (skin-on or off)</li><li>2 tablespoons olive oil</li><li>1 tablespoon butter</li><li>5 cloves garlic, minced</li><li>1 cup heavy cream</li><li>3 ounces fresh baby spinach</li><li>1/2 cup sun-dried tomatoes in oil (drained and chopped)</li><li>1/2 cup freshly grated Parmesan cheese</li><li>Salt and freshly cracked black pepper, to taste</li><li>Fresh lemon slices, for serving</li></ul>\n<!-- /wp:list -->",
    'image' => 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&q=80&w=800'
  ],
  [
    'title' => 'Authentic Italian Classic Tiramisu',
    'slug' => 'authentic-italian-classic-tiramisu',
    'category' => 'Desserts',
    'author' => 'Nonna Maria',
    'readTime' => 8,
    'difficulty' => 'Medium',
    'prepTime' => 25,
    'cookTime' => 0,
    'servings' => 8,
    'calories' => 390,
    'likes' => 68,
    'excerpt' => 'The ultimate Italian coffee-flavored dessert. Made with layers of espresso-dipped ladyfingers and a velvety, rich mascarpone cream dusted with cocoa powder.',
    'content' => "<!-- wp:paragraph -->\n<p>Tiramisu literally translates to 'pick me up'—and it does exactly that. The combination of rich espresso, velvety sweet mascarpone, and a hint of dark cocoa makes it one of the world's most beloved desserts. While there are many modern shortcuts, Nonna's recipe relies on tempering the egg yolks with milk to create a safe, cooked custard base (Sabayon) that gives the cream a heavenly, stable texture.</p>\n<!-- /wp:paragraph -->\n\n<!-- wp:heading -->\n<h2>Ingredients</h2>\n<!-- /wp:heading -->\n<!-- wp:list -->\n<ul><li>6 large egg yolks</li><li>3/4 cup granulated sugar</li><li>2/3 cup whole milk</li><li>1 1/4 cups heavy whipping cream</li><li>1 teaspoon vanilla extract</li><li>1 pound (approx. 2 cups) mascarpone cheese, room temperature</li><li>1 1/4 cups strong brewed espresso or coffee, cooled</li><li>2 tablespoons coffee liqueur (optional, like Kahlúa)</li><li>1 package (approx. 24) Italian Ladyfinger biscuits (Savoiardi)</li><li>Unsweetened cocoa powder, for dusting</li></ul>\n<!-- /wp:list -->",
    'image' => 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&q=80&w=800'
  ],
  [
    'title' => 'Mediterranean Quinoa Salad',
    'slug' => 'mediterranean-quinoa-salad',
    'category' => 'Healthy',
    'author' => 'Elena Rostova',
    'readTime' => 4,
    'difficulty' => 'Easy',
    'prepTime' => 15,
    'cookTime' => 15,
    'servings' => 6,
    'calories' => 270,
    'likes' => 29,
    'excerpt' => 'A colorful, crisp, and refreshing salad packed with plant-based protein, crunchy cucumbers, juicy cherry tomatoes, kalamata olives, and creamy feta cheese in a lemon herb vinaigrette.',
    'content' => "<!-- wp:paragraph -->\n<p>If you're looking for a meal prep savior, this Mediterranean Quinoa Salad is it. Quinoa is a complete protein, meaning it contains all nine essential amino acids. Combined with fiber-rich chickpeas and a rainbow of fresh veggies, this salad will keep you full and energized without feeling heavy.</p>\n<!-- /wp:paragraph -->\n\n<!-- wp:heading -->\n<h2>Ingredients</h2>\n<!-- /wp:heading -->\n<!-- wp:list -->\n<ul><li>1 cup uncooked quinoa (rinsed well)</li><li>2 cups water or vegetable broth</li><li>1 large English cucumber, diced</li><li>1 pint cherry tomatoes, halved</li><li>1 can (15 oz) chickpeas, rinsed and drained</li><li>1/2 cup Kalamata olives, pitted and halved</li><li>1/2 cup red onion, finely chopped</li><li>1/2 cup crumbled feta cheese</li><li>1/3 cup extra virgin olive oil</li></ul>\n<!-- /wp:list -->",
    'image' => 'https://images.unsplash.com/photo-1505576399279-565b52d4ac71?auto=format&fit=crop&q=80&w=800'
  ],
  [
    'title' => 'Gourmet Avocado Toast with Poached Egg',
    'slug' => 'gourmet-avocado-toast-with-poached-egg',
    'category' => 'Breakfast',
    'author' => 'Alex Rivers',
    'readTime' => 5,
    'difficulty' => 'Easy',
    'prepTime' => 5,
    'cookTime' => 5,
    'servings' => 2,
    'calories' => 320,
    'likes' => 54,
    'excerpt' => 'Elevate your morning with thick-cut artisanal sourdough, seasoned mashed avocado, a perfectly poached egg with a runny yolk, and a pinch of chili flakes and microgreens.',
    'content' => "<!-- wp:paragraph -->\n<p>Avocado toast has become a breakfast icon, but the difference between a mediocre toast and a gourmet experience lies in the details. It starts with the bread. You need a sturdy, thick-cut sourdough with a crispy crust and a chewy interior that can support the weight of the toppings.</p>\n<!-- /wp:paragraph -->\n\n<!-- wp:heading -->\n<h2>Ingredients</h2>\n<!-- /wp:heading -->\n<!-- wp:list -->\n<ul><li>2 thick slices of sourdough bread</li><li>1 ripe Hass avocado</li><li>Juice of 1/2 lime</li><li>2 large eggs</li><li>1 tbsp vinegar (for poaching)</li><li>1 tbsp olive oil</li><li>Chili flakes, salt, pepper</li></ul>\n<!-- /wp:list -->",
    'image' => 'https://images.unsplash.com/photo-1541532713592-79a0317b6b77?auto=format&fit=crop&q=80&w=800'
  ],
  [
    'title' => 'Garlic Butter Seared Ribeye Steak',
    'slug' => 'garlic-butter-seared-ribeye-steak',
    'category' => 'Main Course',
    'author' => 'Chef Marcus',
    'readTime' => 7,
    'difficulty' => 'Medium',
    'prepTime' => 10,
    'cookTime' => 12,
    'servings' => 2,
    'calories' => 680,
    'likes' => 83,
    'excerpt' => 'Achieve restaurant-quality sear right in your cast iron skillet. A thick cut ribeye basted with foaming butter, crushed garlic cloves, fresh rosemary, and thyme.',
    'content' => "<!-- wp:paragraph -->\n<p>Cooking the perfect steak is a science. The cast iron skillet is your best friend here because it holds and distributes heat exceptionally well, triggering the Maillard reaction that creates the flavorful browned crust.</p>\n<!-- /wp:paragraph -->\n\n<!-- wp:heading -->\n<h2>Ingredients</h2>\n<!-- /wp:heading -->\n<!-- wp:list -->\n<ul><li>1 thick-cut Ribeye Steak (1.5 lbs)</li><li>2 tbsp high-smoke point oil</li><li>3 tbsp unsalted butter</li><li>4 cloves garlic, smashed</li><li>Fresh rosemary and thyme</li><li>Salt and pepper</li></ul>\n<!-- /wp:list -->",
    'image' => 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=800'
  ],
  [
    'title' => 'Creamy Wild Mushroom Fettuccine',
    'slug' => 'creamy-wild-mushroom-fettuccine',
    'category' => 'Vegetarian',
    'author' => 'Elena Rostova',
    'readTime' => 6,
    'difficulty' => 'Easy',
    'prepTime' => 15,
    'cookTime' => 15,
    'servings' => 4,
    'calories' => 510,
    'likes' => 38,
    'excerpt' => 'An incredibly comforting pasta dish loaded with sautéed shiitake and cremini mushrooms, deglazed with dry white wine, and finished in a parmesan cream sauce.',
    'content' => "<!-- wp:paragraph -->\n<p>Wild mushrooms offer an intense, earthy umami flavor that makes this vegetarian pasta feel satisfying and robust. Sautéing the mushrooms in a hot pan without overcrowding them is the secret to getting a good sear.</p>\n<!-- /wp:paragraph -->\n\n<!-- wp:heading -->\n<h2>Ingredients</h2>\n<!-- /wp:heading -->\n<!-- wp:list -->\n<ul><li>12 oz fettuccine pasta</li><li>2 tbsp olive oil</li><li>2 tbsp butter</li><li>10 oz mixed wild mushrooms, sliced</li><li>1 shallot, chopped</li><li>4 cloves garlic, minced</li><li>1/3 cup dry white wine</li><li>1 cup heavy cream</li><li>3/4 cup Parmesan cheese</li></ul>\n<!-- /wp:list -->",
    'image' => 'https://images.unsplash.com/photo-1645112411341-6c4fd023714a?auto=format&fit=crop&q=80&w=800'
  ],
  [
    'title' => 'Fluffy Blueberry Buttermilk Pancakes',
    'slug' => 'fluffy-blueberry-buttermilk-pancakes',
    'category' => 'Breakfast',
    'author' => 'Chef Isabella',
    'readTime' => 5,
    'difficulty' => 'Easy',
    'prepTime' => 10,
    'cookTime' => 15,
    'servings' => 4,
    'calories' => 340,
    'likes' => 91,
    'excerpt' => 'The ultimate weekend breakfast. Golden, thick, and incredibly fluffy pancakes packed with sweet bursting blueberries, served with a pat of butter and warm maple syrup.',
    'content' => "<!-- wp:paragraph -->\n<p>What is the secret to getting pancakes that are thick and soft as clouds? It comes down to two things: buttermilk and restraint. The acid in buttermilk reacts with the baking soda to create carbon dioxide gas.</p>\n<!-- /wp:paragraph -->\n\n<!-- wp:heading -->\n<h2>Ingredients</h2>\n<!-- /wp:heading -->\n<!-- wp:list -->\n<ul><li>2 cups all-purpose flour</li><li>3 tbsp sugar</li><li>2 tsp baking powder</li><li>1 tsp baking soda</li><li>2 eggs</li><li>2 cups buttermilk</li><li>4 tbsp butter, melted</li><li>1.5 cups blueberries</li></ul>\n<!-- /wp:list -->",
    'image' => 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&q=80&w=800'
  ]
];

foreach ( $blogs as $blog ) {
    $existing = get_page_by_path( $blog['slug'], OBJECT, 'post' );
    $post_id = 0;
    if ( ! $existing ) {
        echo "Creating post: {$blog['title']}...\n";
        
        // Ensure category exists
        $cat_id = wp_create_category( $blog['category'] );

        $post_id = wp_insert_post([
            'post_title' => $blog['title'],
            'post_name' => $blog['slug'],
            'post_content' => $blog['content'],
            'post_excerpt' => $blog['excerpt'],
            'post_status' => 'publish',
            'post_type' => 'post',
            'post_category' => [ $cat_id ]
        ]);
    } else {
        echo "Updating existing post: {$blog['title']}...\n";
        $post_id = $existing->ID;
        
        // Update basic info to match
        wp_update_post([
            'ID' => $post_id,
            'post_content' => $blog['content'],
            'post_excerpt' => $blog['excerpt'],
        ]);
        
        // Ensure category
        $cat_id = wp_create_category( $blog['category'] );
        wp_set_post_categories( $post_id, [ $cat_id ] );
    }

    if ( $post_id && ! is_wp_error( $post_id ) ) {
        // Save post metadata
        update_post_meta( $post_id, 'recipe_prep_time', $blog['prepTime'] );
        update_post_meta( $post_id, 'recipe_cook_time', $blog['cookTime'] );
        update_post_meta( $post_id, 'recipe_difficulty', $blog['difficulty'] );
        update_post_meta( $post_id, 'recipe_calories', $blog['calories'] );
        update_post_meta( $post_id, 'recipe_likes', $blog['likes'] );
        update_post_meta( $post_id, 'recipe_author', $blog['author'] );
        update_post_meta( $post_id, 'recipe_read_time', $blog['readTime'] );
        echo "Metadata updated for: {$blog['title']}.\n";

        // Sideload featured image
        echo "Sideloading featured image for: {$blog['title']}...\n";
        $res = add_featured_image_from_url( $blog['image'], $post_id, $blog['slug'] );
        if ( ! is_wp_error( $res ) ) {
            echo "Featured image set successfully (ID: $res).\n";
        } else {
            echo "Failed to set featured image: " . $res->get_error_message() . "\n";
        }
    }
}

// 6. Update general settings
update_option( 'posts_per_page', 10 );
update_option( 'blog_public', '1' );

echo "\n=============================================\n";
echo "WordPress Cooking Blog setup completed successfully with Recipe Meta!\n";
echo "Visit your site at: http://localhost:8000\n";
echo "=============================================\n";
