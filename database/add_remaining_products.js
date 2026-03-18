const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const db = new sqlite3.Database(path.join(__dirname, 'lanyards.db'));

const run = (sql, params = []) => new Promise((resolve, reject) => {
  db.run(sql, params, function(err) { if (err) reject(err); else resolve(this); });
});
const getOne = (sql, params = []) => new Promise((resolve, reject) => {
  db.get(sql, params, (err, row) => { if (err) reject(err); else resolve(row); });
});

// ==========================================
// MOBILE STAND PRODUCTS
// ==========================================
const mobileStandProducts = [
  { name: 'G3001', price: 25 },
  { name: 'G3002', price: 30 },
  { name: '3008', price: 130 },
  { name: '3009', price: 190 },
  { name: '3014', price: 2000 },
  { name: '3015', price: 900 },
  { name: '3016', price: 1100 },
];

// ==========================================
// MUG AND CUP PRODUCTS
// ==========================================
const mugAndCupProducts = [
  { name: '5101 - White 350ml', price: 350 },
  { name: '5101 - Black 350ml', price: 350 },
  { name: '5102 - Tan 350ml', price: 380 },
  { name: '5103 - Black 350ml', price: 280 },
  { name: '5104 - Black 350ml', price: 400 },
  { name: '5105 - Silver 200ml', price: 160 },
  { name: '6015 - White/Black 320ml', price: 380 },
  { name: '5106 - Blue 480ml', price: 850 },
  { name: '5106 - Green 480ml', price: 850 },
  { name: '5106 - Black 480ml', price: 850 },
  { name: '5107 - Black 400ml', price: 480 },
  { name: '5107 - White 400ml', price: 480 },
  { name: '5107 - Blue 400ml', price: 480 },
  { name: '5108 - Black 400ml', price: 360 },
  { name: '5109 - White 400ml', price: 480 },
  { name: '5109 - Black 400ml', price: 480 },
  { name: '5110 - White 240ml', price: 280 },
  { name: '5110 - Blue 240ml', price: 280 },
  { name: '5110 - Black 240ml', price: 280 },
  { name: '5111 - White Ceramic Bamboo Lid 350ml', price: 350 },
  { name: '5111 - Black Ceramic Bamboo Lid 350ml', price: 350 },
  { name: '5112 - White Ceramic Bamboo Lid 350ml', price: 350 },
  { name: '5112 - Black Ceramic Bamboo Lid 350ml', price: 350 },
  { name: '5113 - Bamboo 350ml', price: 500 },
  { name: '5113 - Wheat Fiber Eco Cork 350ml', price: 270 },
  { name: '5114 - Bamboo Fiber 350ml', price: 160 },
  { name: '5115 - Brown/White 380ml', price: 520 },
  { name: '5116 - Temp Mug 420ml', price: 550 },
  { name: '5117 - Black 1200ml', price: 700 },
  { name: '5121 - White/Black/Blue/Pink/Grey 500ml', price: 350 },
  { name: 'G5080 - White', price: 200 },
  { name: 'Tea Mug - 150ml', price: 250 },
  { name: 'White Mug - 325ml', price: 250 },
  { name: '3 Tone Mug - 325ml', price: 300 },
  { name: 'Magic Mug - 325ml', price: 400 },
];

// ==========================================
// PEN PRODUCTS
// ==========================================
const penProducts = [
  // Page 1 - Left column
  { name: '8001 - BLACK', price: 36 },
  { name: '8001 - BLUE', price: 36 },
  { name: '8001 - WHITE', price: 36 },
  { name: '8002 - BLACK', price: 56 },
  { name: '8002 - WHITE', price: 56 },
  { name: '8005 - RED', price: 44 },
  { name: '8005 - BLACK', price: 44 },
  { name: '8005 - GREY', price: 44 },
  { name: '8005 - BLUE', price: 44 },
  { name: '8003 - BLACK', price: 60 },
  { name: '8006 - BLACK', price: 40 },
  { name: '8006 - BLUE', price: 40 },
  { name: '8006 - BROWN', price: 40 },
  { name: '8008 - BLACK ROSE GOLD', price: 60 },
  { name: '8009 - BLACK', price: 30 },
  { name: '8009 - BLUE', price: 30 },
  { name: '8009 - WHITE', price: 30 },
  { name: '8011 - BLACK', price: 70 },
  { name: '8013 - BLACK', price: 58 },
  { name: '8014 - BLACK', price: 60 },
  { name: '8015 - SILVER BLACK', price: 80 },
  { name: '8015 - GOLDEN BLACK', price: 80 },
  { name: '8016 - BLACK', price: 80 },
  { name: '8018 - BLACK', price: 54 },
  { name: '8019 - BLACK', price: 52 },
  { name: '8020 - BLACK', price: 46 },
  { name: '8020 - BLUE', price: 46 },
  { name: '8020 - WHITE', price: 46 },
  { name: '8021 - BLACK ROSE GOLD', price: 60 },
  // Page 1 - Right column
  { name: '8023 - BLACK', price: 64 },
  { name: '8024 - ROSE GOLD', price: 70 },
  { name: '8025 - ROSE GOLD', price: 60 },
  { name: '8026 - BROWN', price: 54 },
  { name: '8027 - BLACK', price: 80 },
  { name: '8027 - BROWN', price: 80 },
  { name: '8029 - BLACK', price: 46 },
  { name: '8029 - BLUE', price: 46 },
  { name: '8029 - WHITE', price: 46 },
  { name: '8029 - YELLOW', price: 46 },
  { name: '8030 - SILVER', price: 58 },
  { name: '8065 - BAMBOO', price: 36 },
  { name: '8033 - BAMBOO BLACK', price: 60 },
  { name: '8033 - BAMBOO BLUE', price: 60 },
  { name: '8034 - BAMBOO', price: 36 },
  { name: '8035 - CORK', price: 110 },
  { name: '8038 - CORK', price: 36 },
  { name: '8040 - BLACK', price: 36 },
  { name: '8041 - BLACK', price: 30 },
  { name: '8044 - BLACK', price: 18 },
  { name: '8044 - WHITE', price: 18 },
  { name: '8047 - BLACK', price: 55 },
  { name: '8048 - BLACK', price: 104 },
  { name: '8049 - BLACK', price: 110 },
  { name: '8052 - GOLDEN BLACK', price: 100 },
  { name: '8050 - MATT BLACK', price: 60 },
  { name: '8050 - BLUE', price: 60 },
  { name: '8050 - WHITE', price: 60 },
  { name: '8051 - GREY', price: 90 },
  { name: '8051 - BLUE', price: 90 },
  { name: '8051 - TAN', price: 90 },
  // Page 3 - Left column
  { name: '8051 - BLACK', price: 90 },
  { name: '8057 - BLACK', price: 55 },
  { name: '8060 - BLACK', price: 48 },
  { name: '8060 - BLUE', price: 48 },
  { name: '8060 - RED', price: 48 },
  { name: '8063 - BLACK', price: 70 },
  { name: '8064 - BLACK', price: 80 },
  { name: '8031 - BLACK', price: 60 },
  { name: '8066 - BLACK', price: 50 },
  { name: '8067 - BROWN', price: 130 },
  { name: '8068 - BLACK', price: 28 },
  { name: '8069 - BLACK', price: 8 },
  { name: '8070 - WHITE', price: 48 },
  { name: '8070 - BLACK', price: 48 },
  { name: '8071 - CORK', price: 60 },
  { name: '8072 - BLACK', price: 60 },
  { name: '8072 - BLUE', price: 60 },
  { name: '8072 - CREAM', price: 60 },
  { name: '8072 - GREY', price: 60 },
  { name: '8055 - BLACK', price: 56 },
  { name: '8073 - BLACK', price: 50 },
  { name: '8073 - BLUE', price: 50 },
  { name: '8074 - BLUE', price: 56 },
  { name: '8075 - ROSE GOLD', price: 60 },
  { name: '8076 - BLACK', price: 10 },
  { name: '8076 - WHITE', price: 10 },
  { name: '8088', price: 150 },
  { name: '8087', price: 150 },
  { name: '8086', price: 125 },
  { name: '8085', price: 130 },
  // Page 3 - Right column
  { name: '8092', price: 185 },
  { name: '8091', price: 160 },
  { name: '8090', price: 162 },
  { name: '8089', price: 124 },
];

// ==========================================
// MAIN INSERT FUNCTION
// ==========================================
async function addAllProducts() {
  try {
    const categories = {
      'mobile-stand': mobileStandProducts,
      'mug-and-cup': mugAndCupProducts,
      'pen': penProducts,
    };

    for (const [slug, products] of Object.entries(categories)) {
      const cat = await getOne('SELECT id FROM categories WHERE slug = ?', [slug]);
      if (!cat) {
        console.error(`❌ Category "${slug}" not found!`);
        continue;
      }

      console.log(`\n📦 Adding ${products.length} products to "${slug}" (ID: ${cat.id})...`);
      let added = 0;

      for (const p of products) {
        const productSlug = slug + '-' + p.name.toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/-+/g, '-')
          .replace(/^-|-$/g, '');

        const existing = await getOne('SELECT id FROM products WHERE slug = ?', [productSlug]);
        if (existing) {
          console.log(`  ⚠️  "${p.name}" already exists, skipping.`);
          continue;
        }

        await run(
          'INSERT INTO products (category_id, name, slug, description, price_from, image, badge, badge_type, featured) VALUES (?,?,?,?,?,?,?,?,?)',
          [cat.id, p.name, productSlug, `${slug.replace(/-/g,' ')} - ${p.name}`, p.price, '', null, 'default', 0]
        );
        added++;
      }

      // Update product count
      const countRow = await getOne('SELECT COUNT(*) as cnt FROM products WHERE category_id = ?', [cat.id]);
      await run('UPDATE categories SET product_count = ? WHERE id = ?', [countRow.cnt, cat.id]);

      console.log(`  ✅ ${added} added. Total in category: ${countRow.cnt}`);
    }

    console.log('\n🎉 All products added successfully!');
  } catch (err) {
    console.error('❌ Error:', err.message);
  } finally {
    db.close();
  }
}

addAllProducts();
