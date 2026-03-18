const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const db = new sqlite3.Database(path.join(__dirname, 'lanyards.db'));

const run = (sql, params = []) => new Promise((resolve, reject) => {
  db.run(sql, params, function(err) {
    if (err) reject(err);
    else resolve(this);
  });
});

const newCategories = [
  {
    name: 'Bag Catalogue',
    slug: 'bag-catalogue',
    description: 'Premium corporate bags, backpacks, and tote bags for your team.',
    image: '',
    product_count: 0
  },
  {
    name: 'Card Holder',
    slug: 'card-holder',
    description: 'Elegant card holders and ID card sleeves for professional use.',
    image: '',
    product_count: 0
  },
  {
    name: 'Diary',
    slug: 'diary',
    description: 'Custom branded diaries and planners for corporate gifting.',
    image: '',
    product_count: 0
  },
  {
    name: 'Gotek Bottle',
    slug: 'gotek-bottle',
    description: 'Premium branded water bottles and stainless steel flasks.',
    image: '',
    product_count: 0
  },
  {
    name: 'Keychain',
    slug: 'keychain',
    description: 'Custom printed and engraved keychains for promotional use.',
    image: '',
    product_count: 0
  },
  {
    name: 'Mobile Stand',
    slug: 'mobile-stand',
    description: 'Branded mobile stands and phone holders for desk and promotional use.',
    image: '',
    product_count: 0
  },
  {
    name: 'Mug and Cup',
    slug: 'mug-and-cup',
    description: 'Custom printed mugs and cups for corporate branding and gifting.',
    image: '',
    product_count: 0
  },
  {
    name: 'Pen',
    slug: 'pen',
    description: 'Custom branded pens and writing instruments for promotions.',
    image: '',
    product_count: 0
  }
];

async function addCategories() {
  try {
    console.log('Adding new categories...');
    for (const cat of newCategories) {
      // Check if slug already exists
      const existing = await new Promise((resolve, reject) => {
        db.get('SELECT id FROM categories WHERE slug = ?', [cat.slug], (err, row) => {
          if (err) reject(err);
          else resolve(row);
        });
      });

      if (existing) {
        console.log(`⚠️  Category "${cat.name}" already exists, skipping.`);
        continue;
      }

      await run(
        'INSERT INTO categories (name, slug, description, image, product_count) VALUES (?, ?, ?, ?, ?)',
        [cat.name, cat.slug, cat.description, cat.image, cat.product_count]
      );
      console.log(`✅ Added: ${cat.name}`);
    }
    console.log('\n🎉 All categories added successfully!');
  } catch (err) {
    console.error('❌ Error:', err.message);
  } finally {
    db.close();
  }
}

addCategories();
