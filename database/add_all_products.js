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
// CARD HOLDER PRODUCTS
// ==========================================
const cardHolderProducts = [
  { name: '4001 - TAN', price: 110 },
  { name: '4002 - WHITE', price: 110 },
  { name: '4003 - TAN GOLD', price: 120 },
  { name: '4004 - PU IMPORTED (BOX)', price: 110 },
  { name: '4005 - BLACK', price: 130 },
  { name: '4006 - BLUE', price: 110 },
  { name: '4007 - BLACK', price: 110 },
  { name: '4008 - BLACK', price: 110 },
  { name: '4009 - RFID METAL BLACK', price: 200 },
  { name: '4010 - BAMBOO RFID (BOX) Double Sided', price: 140 },
  { name: '4011 - RFID METAL BLUE', price: 200 },
  { name: '4012 - CORK', price: 130 },
  { name: '4013 - BAMBOO PU', price: 130 },
  { name: '4014 - RED', price: 130 },
];

// ==========================================
// DIARY PRODUCTS
// ==========================================
const diaryProducts = [
  { name: '9001 - BLACK', price: 240 },
  { name: '9001 - BLUE', price: 240 },
  { name: '9001 - BROWN', price: 240 },
  { name: '9001 - GREY', price: 240 },
  { name: '9002 - BLACK', price: 240 },
  { name: '9002 - TAN', price: 240 },
  { name: '9003 - BLACK', price: 300 },
  { name: '9003 - BLUE', price: 300 },
  { name: '9003 - BROWN', price: 300 },
  { name: '9004 - BLACK', price: 150 },
  { name: '9004 - TAN', price: 150 },
  { name: '9005 - BLACK', price: 200 },
  { name: '9005 - BLUE', price: 200 },
  { name: '9005 - TAN', price: 200 },
  { name: '9005 - WHITE', price: 200 },
  { name: '9006 - BLACK', price: 260 },
  { name: '9006 - BROWN', price: 260 },
  { name: '9007 - TONE BLACK', price: 300 },
  { name: '9007 - TONE BROWN', price: 300 },
  { name: '9008 - BLACK', price: 300 },
  { name: '9008 - TAN', price: 300 },
  { name: '9009 - BLACK', price: 250 },
  { name: '9009 - TAN', price: 250 },
  { name: '9010 - CROCO', price: 410 },
  { name: '9011 - BLACK', price: 240 },
  { name: '9011 - BLUE', price: 240 },
  { name: '9012 - WOODERN', price: 250 },
  { name: '9013 - BAMBOO', price: 230 },
  { name: '9014 - CORK', price: 240 },
  { name: '9015 - ECO CORK', price: 200 },
  { name: '9016 - BLUE', price: 230 },
  { name: '9016 - GREY', price: 230 },
  { name: '9017 - ECO BLUE', price: 220 },
  { name: '9017 - ECO BLACK', price: 220 },
  { name: '9018 - GOLD', price: 250 },
  { name: '9018 - SILVER', price: 250 },
  { name: '9020 - BLACK CORK', price: 200 },
  { name: '9020 - WHITE CORK', price: 200 },
  { name: '9021 - ECO NOTEPAD', price: 110 },
  { name: '9022 - MOUSE PAD NOTEBOOK BLACK', price: 220 },
  { name: '9022 - MOUSE PAD NOTEBOOK GREY', price: 220 },
  { name: '9023 - ECO NOTEPAD', price: 120 },
  { name: '9024 - ECO FOLDING', price: 260 },
  { name: '9025 - NOTEBOOK', price: 200 },
];

// ==========================================
// KEYCHAIN PRODUCTS
// ==========================================
const keychainProducts = [
  { name: '7001 - BLACK', price: 66 },
  { name: '7001 - BLUE', price: 66 },
  { name: '7001 - CORK', price: 76 },
  { name: '7001 - TAN', price: 66 },
  { name: '7001 - WHITE', price: 66 },
  { name: '7002 - BROWN', price: 76 },
  { name: '7002 - BLACK', price: 76 },
  { name: '7003 - BLACK', price: 56 },
  { name: '7003 - BLUE', price: 56 },
  { name: '7004 - BROWN', price: 66 },
  { name: '7004 - BLACK', price: 66 },
  { name: '7005 - ROSE GOLD', price: 62 },
  { name: '7005 - GOLD', price: 60 },
  { name: '7005 - SILVER', price: 56 },
  { name: '7006 - BLACK', price: 66 },
  { name: '7006 - TAN', price: 66 },
  { name: '7007 - BLACK', price: 60 },
  { name: '7008 - BLACK', price: 70 },
  { name: '7009 - BLACK', price: 80 },
  { name: '7010 - BLACK', price: 36 },
  { name: '7011 - BLACK', price: 36 },
  { name: '7012 - BLACK', price: 52 },
  { name: '7013 - SILVER', price: 60 },
  { name: '7014 - SILVER', price: 70 },
  { name: '7015 - BLACK', price: 36 },
  { name: '7016 - BLACK', price: 36 },
  { name: '7017 - BAMBOO', price: 54 },
  { name: '7018 - BAMBOO', price: 67 },
  { name: '7019 - BAMBOO', price: 63 },
  { name: '7020 - BAMBOO', price: 68 },
  { name: '7022 - WOOD', price: 20 },
  { name: '7023 - CORK', price: 80 },
  { name: '7024 - WOOD', price: 15 },
  { name: '7027 - BLACK', price: 72 },
  { name: '7028 - BAMBOO', price: 58 },
  { name: '7029 - ROSE GOLD', price: 62 },
  { name: '7030 - BLACK', price: 36 },
  { name: '7031 - BLUE', price: 40 },
  { name: '7032 - MOBILE STAND', price: 70 },
  { name: '7033 - BLACK', price: 76 },
  { name: '7034 - BLACK', price: 56 },
  { name: '7035 - BLUE', price: 72 },
  { name: '7035 - BLACK', price: 80 },
  { name: '7036 - BLUE GOLD', price: 80 },
  { name: '7036 - GREY GOLD', price: 80 },
  { name: '7036 - TAN GOLD', price: 80 },
  { name: '7036 - BLACK GOLD', price: 80 },
  { name: '7090 - MIN ORDER 100', price: 65 },
  { name: '7091', price: 15 },
  { name: '7092 - DOUBLE SIDE', price: 46 },
];

// ==========================================
// GOTEK BOTTLE PRODUCTS
// ==========================================
const gotekBottleProducts = [
  // Temperature bottles
  { name: '5051 - Tan 750ml', price: 270 },
  { name: '5052 - Black 750ml', price: 240 },
  { name: '5052 - Blue 750ml', price: 240 },
  { name: '5052 - Ash 750ml', price: 240 },
  { name: '5052 - White 750ml', price: 240 },
  { name: '5052 - Silver 750ml', price: 240 },
  { name: '5055 - Black 750ml', price: 300 },
  { name: '5056 - Black 750ml', price: 270 },
  { name: '5057 - Silver 750ml', price: 250 },
  { name: '5058 - Silver 1L', price: 290 },
  { name: '5059 - Black 1L', price: 290 },
  { name: '5060 - Black 1L', price: 290 },
  // Non Temperature
  { name: '5061 - White 500ml', price: 200 },
  { name: '5061 - Black 500ml', price: 200 },
  { name: '5061 - Brown 500ml', price: 200 },
  // With Temperature (on request - price 0)
  { name: '5062 - Red 500ml (Temp)', price: 0 },
  { name: '5062 - Black 500ml (Temp)', price: 0 },
  { name: '5062 - White 500ml (Temp)', price: 0 },
  { name: '5063 - Blue 500ml (Temp)', price: 0 },
  // Flasks
  { name: '5063 - Flask 500ml', price: 400 },
  { name: '5064 - White 500ml', price: 500 },
  { name: '5064 - Black 500ml', price: 500 },
  { name: '5066 - Bamboo Flask 450ml', price: 540 },
  { name: '5067 - Bamboo Flask 500ml', price: 650 },
  // Right column
  { name: '5068 - Temperature 500ml', price: 700 },
  { name: '5069 - Glass Bottle Bamboo 500ml', price: 260 },
  { name: '5070 - White 500ml', price: 500 },
  { name: '5070 - Black 500ml', price: 500 },
  { name: '5071 - White 500ml', price: 500 },
  { name: '5071 - Black 500ml', price: 500 },
  { name: '5072 - Grey 500ml', price: 500 },
  { name: '5072 - White 500ml', price: 500 },
  { name: '5072 - Black 500ml', price: 500 },
  { name: '5073 - Black 750ml', price: 580 },
  { name: '5073 - White 750ml', price: 580 },
  { name: '5074 - Black 800ml', price: 630 },
  { name: '5074 - Blue 800ml', price: 630 },
  { name: '5074 - Aqua Blue 800ml', price: 630 },
  { name: '5074 - Peach 800ml', price: 630 },
  { name: '5075 - Aqua 600ml', price: 570 },
  { name: '5076 - Black Cork Flask 600ml', price: 800 },
  { name: '5077 - Blue 500ml', price: 550 },
  { name: '5077 - Black 500ml', price: 550 },
  { name: '5078 - Black 500ml', price: 380 },
  { name: '5078 - Blue 750ml', price: 620 },
  { name: '5079 - Green 750ml', price: 620 },
  { name: '5080 - Green 750ml', price: 600 },
  { name: '5081 - Black 750ml', price: 700 },
  { name: '5082 - Green 500ml', price: 580 },
  { name: '5082 - Black 500ml', price: 580 },
  { name: '5082 - Blue 500ml', price: 580 },
  { name: '5082 - White 500ml', price: 580 },
  { name: '5083 - White 750ml', price: 750 },
  { name: '5083 - Black 750ml', price: 750 },
  { name: '5085 - Suction Mug 380ml', price: 610 },
  { name: '5086 - 500ml', price: 460 },
];

// ==========================================
// MAIN INSERT FUNCTION
// ==========================================
async function addAllProducts() {
  try {
    const categories = {
      'card-holder': cardHolderProducts,
      'diary': diaryProducts,
      'keychain': keychainProducts,
      'gotek-bottle': gotekBottleProducts,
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
