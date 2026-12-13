========================================================================
                 WEBSITE OWNER'S EASY EDITING GUIDE
========================================================================

Welcome! Your product showcase website works right out of the box—no
installation, no coding knowledge, and no special software required.

To view your website at any time:
  -> Double-click "index.html" to open it in Chrome, Edge, Safari, or Firefox.

You ONLY ever need to edit TWO files:
  1. products.js  --> To add, remove, or update your products.
  2. config.js    --> To update your business name, phone, WhatsApp,
                      email, address, social links, or colors.

Use Notepad (Windows), TextEdit (Mac), or VS Code to edit these files.
Always save the file, then refresh your browser (Ctrl+R or Cmd+R).


------------------------------------------------------------------------
1. HOW TO ADD A NEW PRODUCT
------------------------------------------------------------------------
1. Put your new product photo inside the "images" folder.
   Example: my-new-speaker.jpg
2. Open "products.js".
3. Copy one full product block from { to }, (including the comma at the end).
4. Paste it right below another product inside the [ ... ] list.
5. Give it a new id number (for example: 11).
6. Replace the text inside quotation marks ("...") with your new product's
   name, description, price, category, and image path ("images/my-new-speaker.jpg").
7. Save "products.js" and refresh your browser.


------------------------------------------------------------------------
2. HOW TO REMOVE A PRODUCT
------------------------------------------------------------------------
1. Open "products.js".
2. Find the product you want to remove.
3. Delete everything from its opening { to its closing }, (including the comma).
4. Save "products.js" and refresh your browser.


------------------------------------------------------------------------
3. HOW TO CHANGE PRODUCT PRICES
------------------------------------------------------------------------
1. Open "products.js".
2. Find the product and look for the line:  price: 199,
3. Change the number (do not put quotes around the number).
   Example:  price: 175,
4. To change the currency symbol ($ / ₹ / € / £), open "config.js" and
   edit the "currencySymbol" line.
5. Save and refresh your browser.


------------------------------------------------------------------------
4. HOW TO CHANGE PRODUCT STATUS (Available / Out of Stock / Coming Soon)
------------------------------------------------------------------------
1. Open "products.js" and find your product.
2. Look for:  status: "available",
3. Replace the word inside the quotes with ONE of these exact choices:
   - "available"     --> Shows green Available badge & WhatsApp Enquire button.
   - "out-of-stock"  --> Shows red Out of Stock badge, disables buying, and
                         shows "Notify / Enquire" button instead.
   - "coming-soon"   --> Shows orange Coming Soon badge, places it in the
                         Coming Soon section, and shows "Enquire About Launch".

Additional Highlights (work independently of status):
- featured: true     --> Shows the product in the Featured Products section.
                         (Change to false to remove from Featured.)
- newArrival: true   --> Displays a "New Arrival" badge on the card.
- badge: "Best Seller" --> Optional extra tag (use "" for no custom badge).


------------------------------------------------------------------------
5. HOW TO REPLACE PRODUCT IMAGES
------------------------------------------------------------------------
1. Place your new image file inside the "images" folder.
   Recommended image formats: .jpg, .png, or .webp
   Tip: Clear, square or landscape photos look best.
2. Open "products.js".
3. Update the image line to match your exact filename:
   Example:  image: "images/wireless-headphones.jpg",
4. Save "products.js" and refresh your browser.
   (If a file path is misspelled or missing, the website automatically
   shows a clean placeholder graphic instead of a broken image icon.)


------------------------------------------------------------------------
6. HOW TO ADD NEW CATEGORIES
------------------------------------------------------------------------
You do NOT need to configure categories separately!
1. In "products.js", simply type any category name you want on a product:
   Example:  category: "Smart Lighting",
2. Save and refresh your browser.
3. The website automatically adds "Smart Lighting" to the category filter
   buttons and navigation menu!


------------------------------------------------------------------------
7. HOW TO CHANGE BUSINESS NAME, PHONE, WHATSAPP, EMAIL & ADDRESS
------------------------------------------------------------------------
1. Open "config.js".
2. Look for the clearly marked [EDIT HERE] lines:
   - businessName     --> Your store or company name
   - tagline          --> Short slogan under your business name
   - phone            --> Primary phone number displayed to visitors
   - secondaryPhone   --> Second phone number (or "" to hide)
   - whatsappNumber   --> Full number WITH country code, DIGITS ONLY
                          (Example: "917903915658")
   - email            --> Contact email address
   - address          --> Store or office address
   - instagramUrl     --> Your Instagram link (or "" to hide)
   - facebookUrl      --> Your Facebook link (or "" to hide)
   - themeColors      --> Change primary accent or background colors
   - copyrightSuffix  --> Footer copyright text (the year updates automatically)
3. Save "config.js" and refresh your browser.


------------------------------------------------------------------------
TROUBLESHOOTING TIPS
------------------------------------------------------------------------
If your products disappear after editing "products.js":
- Check that every opening quote " has a matching closing quote ".
- Check that every product block ends with }, before the next { block.
- Check that "featured" and "newArrival" are written as true or false
  WITHOUT quotation marks.
- Check that "price" is a plain number WITHOUT currency symbols or quotes.
========================================================================
