const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const db = new sqlite3.Database(path.join(__dirname, 'lanyards.db'));

const run = (sql, params = []) => new Promise((resolve, reject) => {
  db.run(sql, params, function(err) {
    if (err) reject(err);
    else resolve(this);
  });
});

const getOne = (sql, params = []) => new Promise((resolve, reject) => {
  db.get(sql, params, (err, row) => {
    if (err) reject(err);
    else resolve(row);
  });
});

// All Bag Catalogue products from the PDF screenshot
const bagProducts = [
  // G7001 - G7020 series
  { name: 'G7001', price: 350 },
  { name: 'G7002', price: 830 },
  { name: 'G7003', price: 1190 },
  { name: 'G7004', price: 1190 },
  { name: 'G7005', price: 1274 },
  { name: 'G7006', price: 1372 },
  { name: 'G7007', price: 1372 },
  { name: 'G7008', price: 1372 },
  { name: 'G7009', price: 1330 },
  { name: 'G7010', price: 570 },
  { name: 'G7011', price: 553 },
  { name: 'G7012', price: 576 },
  { name: 'G7013', price: 552 },
  { name: 'G7014', price: 546 },
  { name: 'G7015', price: 510 },
  { name: 'G7016', price: 576 },
  { name: 'G7017', price: 666 },
  { name: 'G7018', price: 558 },
  { name: 'G7019', price: 732 },
  { name: 'G7020', price: 618 },

  // 3501 - 3513 series
  { name: '3501', price: 700 },
  { name: '3502', price: 350 },
  { name: '3503', price: 350 },
  { name: '3504', price: 350 },
  { name: '3505', price: 250 },
  { name: '3506', price: 400 },
  { name: '3507', price: 380 },
  { name: '3508', price: 650 },
  { name: '3509', price: 440 },
  { name: '3510', price: 280 },
  { name: '3511', price: 360 },
  { name: '3512', price: 550 },
  { name: '3513', price: 800 },

  // 3551 - 3561 series
  { name: '3551', price: 160 },
  { name: '3552', price: 90 },
  { name: '3553', price: 160 },
  { name: '3554', price: 270 },
  { name: '3555', price: 150 },
  { name: '3556', price: 170 },
  { name: '3557', price: 200 },
  { name: '3558', price: 140 },
  { name: '3559', price: 100 },
  { name: '3560', price: 130 },
  { name: '3561', price: 800 },
];

async function addBagProducts() {
  try {
    // Get the Bag Catalogue category ID
    const cat = await getOne('SELECT id FROM categories WHERE slug = ?', ['bag-catalogue']);
    if (!cat) {
      console.error('❌ Bag Catalogue category not found!');
      return;
    }
    const catId = cat.id;
    console.log(`Found Bag Catalogue category (ID: ${catId})`);
    console.log(`Adding ${bagProducts.length} products...\n`);

    let added = 0;
    for (const p of bagProducts) {
      const slug = 'bag-' + p.name.toLowerCase().replace(/\s+/g, '-');

      // Check if already exists
      const existing = await getOne('SELECT id FROM products WHERE slug = ?', [slug]);
      if (existing) {
        console.log(`⚠️  "${p.name}" already exists, skipping.`);
        continue;
      }

      await run(
        'INSERT INTO products (category_id, name, slug, description, price_from, image, badge, badge_type, featured) VALUES (?,?,?,?,?,?,?,?,?)',
        [catId, p.name, slug, `Bag Catalogue - ${p.name}`, p.price, '', null, 'default', 0]
      );
      added++;
      console.log(`✅ Added: ${p.name} - ₹${p.price}`);
    }

    // Update product count on category
    await run('UPDATE categories SET product_count = ? WHERE id = ?', [bagProducts.length, catId]);

    console.log(`\n🎉 Done! ${added} products added to Bag Catalogue.`);
  } catch (err) {
    console.error('❌ Error:', err.message);
  } finally {
    db.close();
  }
}

addBagProducts();
