/*
========================================================================
                 EASY PRODUCT MANAGEMENT GUIDE
========================================================================

You do NOT need coding knowledge to edit this file.
This is the ONLY file you need to edit to add, remove, or update products.

TO ADD A PRODUCT:
1. Copy one complete sample product block below (from { to }, ).
2. Paste it inside the products list [ ... ] below.
3. Give it a unique id number (for example: 11).
4. Change the information inside quotation marks ("...").
5. Save this file and refresh your website in the browser.

TO REMOVE A PRODUCT:
1. Delete the entire block from { to }, for that product.
2. Save this file and refresh your website.

IMPORTANT RULES:
- Do NOT delete quotation marks (" ").
- Do NOT delete commas (,) between items or brackets ([ ], { }).
- Keep image filenames exact (example: "images/wireless-headphones.jpg").
- Put new product images inside the "images" folder first.

PRODUCT INFORMATION GUIDE:

  id          = A unique number for each product (1, 2, 3...)
  name        = Product name
  description = Full product description
  price       = Product selling price (numbers only, e.g. 2499)
  category    = Product category (new categories appear in filters automatically!)
  image       = Image path inside the images folder (e.g. "images/smart-watch.jpg")
  status      = Choose ONE of these exact words:
                  "available"     -> Green badge, shows "Enquire on WhatsApp" button
                  "out-of-stock"  -> Red/neutral badge, disables buying, shows "Notify / Enquire"
                  "coming-soon"   -> Orange badge, shows in Coming Soon section & "Enquire About Launch"
  featured    = true or false (no quotes! true shows the product in Featured Products)
  newArrival  = true or false (no quotes! true highlights the product with a "New Arrival" badge)
  badge       = Optional custom badge label (e.g. "Best Seller") or "" for none

NOTE: "featured" and "newArrival" work independently of "status".
For example, a product can be BOTH featured: true AND status: "out-of-stock".
========================================================================
*/

const products = [

    // ==========================================
    // PRODUCT 1 - EDIT THE INFORMATION BELOW
    // ==========================================
    {
        id: 1,

        // [EDIT HERE] Write your product name
        name: "ALIXA Studio ANC Wireless Headphones",

        // [EDIT HERE] Write your product description
        description: "Engineered with adaptive hybrid active noise cancellation, 40mm custom drivers, and plush memory-foam ear cushions delivering up to 38 hours of uninterrupted wireless audio.",

        // [EDIT HERE] Enter product price (number only)
        price: 4999,

        // [EDIT HERE] Enter category
        category: "Audio",

        // [EDIT HERE] Add image path
        image: "images/wireless-headphones.webp",

        // [EDIT HERE] Choose product status:
        // "available" / "out-of-stock" / "coming-soon"
        status: "available",

        // [EDIT HERE] Set true to feature this product, or false
        featured: true,

        // [EDIT HERE] Set true to highlight as New Arrival, or false
        newArrival: false,

        // [EDIT HERE] Optional custom badge (or leave "")
        badge: "Best Seller"
    },

    // ==========================================
    // PRODUCT 2 - EDIT THE INFORMATION BELOW
    // ==========================================
    {
        id: 2,

        // [EDIT HERE] Write your product name
        name: "ALIXA Chrono S2 Smart Watch",

        // [EDIT HERE] Write your product description
        description: "Brushed metallic dial with a crisp AMOLED display, Bluetooth calling, 10-day battery life, precision health & fitness tracking, and a breathable woven everyday strap.",

        // [EDIT HERE] Enter product price (number only)
        price: 3999,

        // [EDIT HERE] Enter category
        category: "Wearables",

        // [EDIT HERE] Add image path
        image: "images/smart-watch.webp",

        // [EDIT HERE] Choose product status:
        // "available" / "out-of-stock" / "coming-soon"
        status: "available",

        // [EDIT HERE] Set true to feature this product, or false
        featured: true,

        // [EDIT HERE] Set true to highlight as New Arrival, or false
        newArrival: true,

        // [EDIT HERE] Optional custom badge (or leave "")
        badge: ""
    },

    // ==========================================
    // PRODUCT 3 - EDIT THE INFORMATION BELOW
    // ==========================================
    {
        id: 3,

        // [EDIT HERE] Write your product name
        name: "MagCore 3-in-1 Fast Charging Stand",

        // [EDIT HERE] Write your product description
        description: "Weighted magnetic wireless charging dock that fast-charges your smartphone, smartwatch, and wireless earbuds simultaneously while keeping desk cables completely clutter-free.",

        // [EDIT HERE] Enter product price (number only)
        price: 2799,

        // [EDIT HERE] Enter category
        category: "Charging & Power",

        // [EDIT HERE] Add image path
        image: "images/charging-dock.webp",

        // [EDIT HERE] Choose product status:
        // "available" / "out-of-stock" / "coming-soon"
        status: "available",

        // [EDIT HERE] Set true to feature this product, or false
        featured: true,

        // [EDIT HERE] Set true to highlight as New Arrival, or false
        newArrival: false,

        // [EDIT HERE] Optional custom badge (or leave "")
        badge: "Top Rated"
    },

    // ==========================================
    // PRODUCT 4 - EDIT THE INFORMATION BELOW
    // ==========================================
    {
        id: 4,

        // [EDIT HERE] Write your product name
        name: "Tactile Pro 75% Wireless Keyboard",

        // [EDIT HERE] Write your product description
        description: "CNC-machined anodized aluminum chassis with tri-mode Bluetooth & USB-C connectivity, hot-swappable tactile switches, and durable PBT keycaps for mobile and desktop setups.",

        // [EDIT HERE] Enter product price (number only)
        price: 5499,

        // [EDIT HERE] Enter category
        category: "Workspace",

        // [EDIT HERE] Add image path
        image: "images/mechanical-keyboard.webp",

        // [EDIT HERE] Choose product status:
        // "available" / "out-of-stock" / "coming-soon"
        status: "out-of-stock",

        // [EDIT HERE] Set true to feature this product, or false
        featured: true,

        // [EDIT HERE] Set true to highlight as New Arrival, or false
        newArrival: false,

        // [EDIT HERE] Optional custom badge (or leave "")
        badge: "Popular"
    },

    // ==========================================
    // PRODUCT 5 - EDIT THE INFORMATION BELOW
    // ==========================================
    {
        id: 5,

        // [EDIT HERE] Write your product name
        name: "Resonance 360 Portable Speaker",

        // [EDIT HERE] Write your product description
        description: "Omnidirectional Bluetooth speaker wrapped in acoustic charcoal weave and brushed metal. Splash-resistant IP67 build with 20 hours of punchy, room-filling sound.",

        // [EDIT HERE] Enter product price (number only)
        price: 3299,

        // [EDIT HERE] Enter category
        category: "Audio",

        // [EDIT HERE] Add image path
        image: "images/portable-speaker.webp",

        // [EDIT HERE] Choose product status:
        // "available" / "out-of-stock" / "coming-soon"
        status: "available",

        // [EDIT HERE] Set true to feature this product, or false
        featured: true,

        // [EDIT HERE] Set true to highlight as New Arrival, or false
        newArrival: false,

        // [EDIT HERE] Optional custom badge (or leave "")
        badge: ""
    },

    // ==========================================
    // PRODUCT 6 - EDIT THE INFORMATION BELOW
    // ==========================================
    {
        id: 6,

        // [EDIT HERE] Write your product name
        name: "Pulse Air True Wireless Earbuds",

        // [EDIT HERE] Write your product description
        description: "Featherlight ergonomic TWS earbuds housed in a pocket-sized pebble metallic charging case. Delivers crisp bass, multipoint Bluetooth 5.4 pairing, and clear ENC call quality.",

        // [EDIT HERE] Enter product price (number only)
        price: 2199,

        // [EDIT HERE] Enter category
        category: "Audio",

        // [EDIT HERE] Add image path
        image: "images/smart-earbuds.webp",

        // [EDIT HERE] Choose product status:
        // "available" / "out-of-stock" / "coming-soon"
        status: "coming-soon",

        // [EDIT HERE] Set true to feature this product, or false
        featured: false,

        // [EDIT HERE] Set true to highlight as New Arrival, or false
        newArrival: true,

        // [EDIT HERE] Optional custom badge (or leave "")
        badge: "Pre-Launch"
    },

    // ==========================================
    // PRODUCT 7 - EDIT THE INFORMATION BELOW
    // ==========================================
    {
        id: 7,

        // [EDIT HERE] Write your product name
        name: "Halo Architect USB-C Desk Lamp",

        // [EDIT HERE] Write your product description
        description: "Sleek matte aluminum task light powered via USB-C with flicker-free illumination, touch dimming controls, and warm-to-cool color temperature presets.",

        // [EDIT HERE] Enter product price (number only)
        price: 2499,

        // [EDIT HERE] Enter category
        category: "Workspace",

        // [EDIT HERE] Add image path
        image: "images/desk-lamp.webp",

        // [EDIT HERE] Choose product status:
        // "available" / "out-of-stock" / "coming-soon"
        status: "available",

        // [EDIT HERE] Set true to feature this product, or false
        featured: false,

        // [EDIT HERE] Set true to highlight as New Arrival, or false
        newArrival: true,

        // [EDIT HERE] Optional custom badge (or leave "")
        badge: "Editor's Pick"
    },

    // ==========================================
    // PRODUCT 8 - EDIT THE INFORMATION BELOW
    // ==========================================
    {
        id: 8,

        // [EDIT HERE] Write your product name
        name: "Artisan Merino & Leather Desk Mat",

        // [EDIT HERE] Write your product description
        description: "Rich cognac leather paired with dense charcoal wool felt. Protects your workspace surface and keeps your smartphone, charger, and keyboard neatly organized.",

        // [EDIT HERE] Enter product price (number only)
        price: 1299,

        // [EDIT HERE] Enter category
        category: "Workspace",

        // [EDIT HERE] Add image path
        image: "images/leather-desk-mat.webp",

        // [EDIT HERE] Choose product status:
        // "available" / "out-of-stock" / "coming-soon"
        status: "out-of-stock",

        // [EDIT HERE] Set true to feature this product, or false
        featured: false,

        // [EDIT HERE] Set true to highlight as New Arrival, or false
        newArrival: false,

        // [EDIT HERE] Optional custom badge (or leave "")
        badge: "Restocking"
    },

    // ==========================================
    // PRODUCT 9 - EDIT THE INFORMATION BELOW
    // ==========================================
    {
        id: 9,

        // [EDIT HERE] Write your product name
        name: "EmberCraft Smart Thermal Mug",

        // [EDIT HERE] Write your product description
        description: "Matte ceramic smart mug with a slim brushed-gold induction charging coaster that keeps beverages at your exact preferred temperature between 50°C and 65°C.",

        // [EDIT HERE] Enter product price (number only)
        price: 2999,

        // [EDIT HERE] Enter category
        category: "Smart Essentials",

        // [EDIT HERE] Add image path
        image: "images/smart-mug.svg",

        // [EDIT HERE] Choose product status:
        // "available" / "out-of-stock" / "coming-soon"
        status: "coming-soon",

        // [EDIT HERE] Set true to feature this product, or false
        featured: true,

        // [EDIT HERE] Set true to highlight as New Arrival, or false
        newArrival: false,

        // [EDIT HERE] Optional custom badge (or leave "")
        badge: "Launching Soon"
    },

    // ==========================================
    // PRODUCT 10 - EDIT THE INFORMATION BELOW
    // ==========================================
    {
        id: 10,

        // [EDIT HERE] Write your product name
        name: "Clarity 4K Studio Webcam",

        // [EDIT HERE] Write your product description
        description: "Precision glass optics with low-light HDR enhancement, dual noise-reducing microphones, USB-C plug-and-play setup, and a built-in magnetic privacy shutter.",

        // [EDIT HERE] Enter product price (number only)
        price: 3699,

        // [EDIT HERE] Enter category
        category: "Workspace",

        // [EDIT HERE] Add image path
        image: "images/webcam-4k.webp",

        // [EDIT HERE] Choose product status:
        // "available" / "out-of-stock" / "coming-soon"
        status: "available",

        // [EDIT HERE] Set true to feature this product, or false
        featured: false,

        // [EDIT HERE] Set true to highlight as New Arrival, or false
        newArrival: true,

        // [EDIT HERE] Optional custom badge (or leave "")
        badge: ""
    },

  {
        id: 10,

        // [EDIT HERE] Write your product name
        name: "Mobile Phone",

        // [EDIT HERE] Write your product description
        description: "New Phone",

        // [EDIT HERE] Enter product price (number only)
        price: 24999,

        // [EDIT HERE] Enter category
        category: "Phone",

        // [EDIT HERE] Add image path
        image: "images/mobile-image.png",

        // [EDIT HERE] Choose product status:
        // "available" / "out-of-stock" / "coming-soon"
        status: "coming-soon",

        // [EDIT HERE] Set true to feature this product, or false
        featured: true,

        // [EDIT HERE] Set true to highlight as New Arrival, or false
        newArrival: false,

        // [EDIT HERE] Optional custom badge (or leave "")
        badge: ""
    }

];
