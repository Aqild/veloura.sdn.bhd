import 'dotenv/config'
import bcrypt from 'bcryptjs'
import db from './db.js'
import { slugify } from './util.js'

const reset = process.argv.includes('--reset')
const IMG = '/images/products'
const sizes = ['S', 'M', 'L', 'XL']

const perfumeText = (name, who) =>
  `${name} Eau de Parfum for ${who}. A 100 ml bottle from the Veloura fragrance collection: more than a fragrance, a feeling.`

// Launch catalog from the PRD: 20 products
// Photos: put your own file in public/images/products/ and use the same name (or edit the product in the admin dashboard).
const catalog = [
  // 10 perfumes, 150 ml, RM 120, stock 50
  ...[
    ['Amber Charm', 'men'], ['Noir Legacy', 'men'], ['Ocean Vantage', 'men'], ['Rouge Intense', 'men'], ['Vetiver Edge', 'men'],
    ['Rosé Embrace', 'women'], ['Golden Allure', 'women'], ['Velvet Bloom', 'women'], ['Pure Éclat', 'women'], ['Rouge Désire', 'women'],
  ].map(([name, gender]) => {
    const slug = slugify(name)
    return {
      name, gender, category: 'perfume', price: 120, stock: 50, options: ['100 ml'],
      images: [`${IMG}/${slug}-1.webp`],
      description: perfumeText(name, gender),
    }
  }),
  // 4 bags, RM 90, stock 30
  ...['Tote Bag', 'Backpack', 'Handbag', 'Sling Bag'].map((name) => ({
    name: `Veloura ${name}`, category: 'bags', price: 90, stock: 30, options: [],
    images: [`${IMG}/${slugify(name)}-1.webp`],
    description: `${name} with the Veloura mark. Clean lines, roomy and made for every day.`,
  })),
    // 4 t-shirts (2 designs x 2 colours), RM 120, stock 30, sizes S-XL
  { name: 'Veloura Crop Tee (Black)', gender: 'women', category: 't-shirts', price: 120, stock: 30, options: sizes,
    images: [`${IMG}/crop-tee-black-1.webp`, `${IMG}/crop-tee-black-2.webp`], description: 'Cropped cotton tee for women with a soft, structured feel.' },
  { name: 'Veloura Crop Tee (Brown)', gender: 'women', category: 't-shirts', price: 120, stock: 30, options: sizes,
    images: [`${IMG}/crop-tee-brown-1.webp`, `${IMG}/crop-tee-brown-2.webp`], description: 'Cropped cotton tee for women with a soft, structured feel.' },
  { name: 'Veloura Boxy Tee (Black)', gender: 'men', category: 't-shirts', price: 120, stock: 30, options: sizes,
    images: [`${IMG}/boxy-tee-black-1.webp`, `${IMG}/boxy-tee-black-2.webp`], description: 'Boxy-fit heavyweight cotton tee for men.' },
  { name: 'Veloura Boxy Tee (Brown)', gender: 'men', category: 't-shirts', price: 120, stock: 30, options: sizes,
    images: [`${IMG}/boxy-tee-brown-1.webp`, `${IMG}/boxy-tee-brown-2.webp`], description: 'Boxy-fit heavyweight cotton tee for men.' },
  // accessories, stock 30 each
  { name: 'Veloura Socks (Black)', category: 'accessories', price: 20, stock: 30, options: [],
    images: [`${IMG}/socks-black-1.webp`], description: 'Soft ribbed socks with the Veloura mark.' },
  { name: 'Veloura Socks (White)', category: 'accessories', price: 20, stock: 30, options: [],
    images: [`${IMG}/socks-white-1.webp`], description: 'Soft ribbed socks with the Veloura mark.' },
  { name: 'Veloura Rug', category: 'accessories', price: 100, stock: 30, options: [],
    images: [`${IMG}/rug-1.webp`], description: 'A rug with the Veloura brand woven in.' },
  { name: 'Veloura Bandana', category: 'accessories', price: 20, stock: 30, options: [],
    images: [`${IMG}/bandana-1.webp`], description: 'Printed cotton bandana. Wear it on your head, neck or bag.' },
]

if (reset) {
  db.exec('DELETE FROM order_items; DELETE FROM orders; DELETE FROM products;')
  console.log('Products, orders and order items cleared.')
}

if (db.prepare('SELECT COUNT(*) AS n FROM products').get().n === 0) {
  const ins = db.prepare(`INSERT INTO products (name, slug, price, category, gender, options, images, description, stock)
    VALUES (@name, @slug, @price, @category, @gender, @options, @images, @description, @stock)`)
  db.transaction(() => {
    for (const p of catalog) {
      ins.run({
        ...p, gender: p.gender || null, slug: slugify(p.name),
        options: JSON.stringify(p.options), images: JSON.stringify(p.images),
      })
    }
  })()
  console.log(`Seeded ${catalog.length} products.`)
}

// ---------- 6 admin accounts ----------
// Admin 1 (the owner) uses ADMIN_EMAIL / ADMIN_PASSWORD (also accepts ADMIN1_EMAIL / ADMIN1_PASSWORD).
// Admins 2-6 use ADMIN2_EMAIL / ADMIN2_PASSWORD ... ADMIN6_EMAIL / ADMIN6_PASSWORD.
// Accounts are kept in sync with these variables on every start, so changing them on Render really works.
// An admin 2-6 without a password is skipped (never created with a guessable default).
const ADMIN_NAMES = ['Owner', 'Admin 2', 'Admin 3', 'Admin 4', 'Admin 5', 'Admin 6']
const clean = (v) => String(v ?? '').trim()
const admins = ADMIN_NAMES.map((name, i) => {
  const n = i + 1
  const env = process.env
  const email = clean(env[`ADMIN${n}_EMAIL`] || (n === 1 ? env.ADMIN_EMAIL || env.ADMIN_USERNAME || env.ADMIN_Username || 'admin@veloura.com' : `admin${n}@veloura.com`)).toLowerCase()
  const password = clean(env[`ADMIN${n}_PASSWORD`] || (n === 1 ? env.ADMIN_PASSWORD || 'ChangeMe123!' : ''))
  return { name: clean(env[`ADMIN${n}_NAME`]) || name, email, password }
}).filter((a) => a.password)

db.transaction(() => {
  db.prepare(`DELETE FROM admins WHERE email NOT IN (${admins.map(() => '?').join(',')})`).run(...admins.map((a) => a.email))
  for (const a of admins) {
    const hash = bcrypt.hashSync(a.password, 10)
    if (db.prepare('SELECT id FROM admins WHERE email = ?').get(a.email)) db.prepare('UPDATE admins SET password_hash = ?, name = ? WHERE email = ?').run(hash, a.name, a.email)
    else db.prepare('INSERT INTO admins (email, name, password_hash) VALUES (?, ?, ?)').run(a.email, a.name, hash)
  }
})()
console.log(`${admins.length} admin account(s) ready: ${admins.map((a) => a.email).join(', ')}`)
if (!process.env.ADMIN_PASSWORD) console.warn('ADMIN_PASSWORD is not set - admin 1 uses the default ChangeMe123! Set it before going online.')
