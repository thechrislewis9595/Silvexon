const bcrypt = require("bcryptjs");
const db = require("../src/config/db");
const PRODUCTS = require("./products");

const ADMIN_EMAIL = "admin@gmail.com";
const ADMIN_PASSWORD = "Admin@123";
const ADMIN_NAME = "Admin";
const ADMIN_MOBILE = "9999999999";

// ==================== CATEGORIES ====================
const CATEGORIES = [
  { name: "Summerwear", slug: "summer-wear" },
  { name: "Winterwear", slug: "winter-wear" },
  { name: "Male-Shirts", slug: "male-shirts" },
  { name: "Female-Shirts", slug: "female-shirts" },
  { name: "Tops", slug: "tops" },
  { name: "Skirts", slug: "skirts" },
  { name: "Sportswear", slug: "sportswear" },
  { name: "Co-ords", slug: "co-ords" },
  { name: "Night-Out", slug: "night-out" },
  { name: "Gym", slug: "gym" },
  { name: "Men-Footwear", slug: "men-footwear" },
  { name: "Women-Footwear", slug: "women-footwear" },
  { name: "Shirts", slug: "shirts" },
  { name: "Denim", slug: "denim" },
];

const BRANDS = [{ name: "Silvexon", slug: "Silvexon" }];

// ==================== SEED ADMIN ====================
async function seedAdmin() {
  console.log("🌱 Seeding admin user...");

  const [existing] = await db.query(
    "SELECT id, role FROM users WHERE email = ? LIMIT 1",
    [ADMIN_EMAIL],
  );

  const passwordHash = await bcrypt.hash(ADMIN_PASSWORD, 10);

  if (existing.length > 0) {
    const admin = existing[0];
    await db.query(
      `UPDATE users
       SET password = ?, role = 'admin', is_verified = TRUE
       WHERE id = ?`,
      [passwordHash, admin.id],
    );
    console.log(
      `✅ Admin '${ADMIN_EMAIL}' already existed — password reset, role ensured.`,
    );
  } else {
    await db.query(
      `INSERT INTO users (full_name, email, mobile, password, role, is_verified)
       VALUES (?, ?, ?, ?, 'admin', TRUE)`,
      [ADMIN_NAME, ADMIN_EMAIL, ADMIN_MOBILE, passwordHash],
    );
    console.log(`✅ Admin '${ADMIN_EMAIL}' created.`);
  }
}

// ==================== SEED CATEGORIES ====================
async function seedCategories() {
  console.log("🌱 Seeding categories...");

  let inserted = 0;
  let skipped = 0;

  for (const cat of CATEGORIES) {
    const [existing] = await db.query(
      "SELECT id FROM categories WHERE slug = ? LIMIT 1",
      [cat.slug],
    );

    if (existing.length > 0) {
      skipped++;
      continue;
    }

    await db.query(
      `INSERT INTO categories (name, slug, status)
       VALUES (?, ?, 'active')`,
      [cat.name, cat.slug],
    );
    inserted++;
    console.log(`  ✅ Created category: ${cat.name}`);
  }

  console.log(
    `✅ Categories — ${inserted} inserted, ${skipped} already existed.`,
  );
}

// ==================== SEED BRANDS ====================
async function seedBrands() {
  console.log("🌱 Seeding brands...");

  let inserted = 0;
  let skipped = 0;

  for (const brand of BRANDS) {
    const [existing] = await db.query(
      "SELECT id FROM brands WHERE slug = ? LIMIT 1",
      [brand.slug],
    );

    if (existing.length > 0) {
      skipped++;
      continue;
    }

    await db.query(
      `INSERT INTO brands (name, slug, status)
       VALUES (?, ?, 'active')`,
      [brand.name, brand.slug],
    );
    inserted++;
    console.log(`  ✅ Created brand: ${brand.name}`);
  }

  console.log(`✅ Brands — ${inserted} inserted, ${skipped} already existed.`);
}

// ==================== SEED PRODUCTS ====================
async function seedProducts() {
  console.log("🌱 Seeding products...");

  let inserted = 0;
  let skipped = 0;

  for (const p of PRODUCTS) {
    const [existing] = await db.query(
      "SELECT id FROM products WHERE slug = ? LIMIT 1",
      [p.slug],
    );

    if (existing.length > 0) {
      skipped++;
      continue;
    }

    await db.query(
      `INSERT INTO products (
        name, slug, description, long_description, materials, care_instructions,
        specifications, additional_info, weight, warranty,
        admin_email, admin_name, admin_number,
        price, discount_price, stock_quantity, category, brand, packing_standard,
        video_url, type, affiliate_link,
        product_images, tags, colors, sizes, features, variants,
        delivery_charges, default_delivery_charge,
        is_featured, is_new_arrival, status
      ) VALUES (
        ?, ?, ?, ?, ?, ?,
        ?, ?, ?, ?,
        ?, ?, ?,
        ?, ?, ?, ?, ?, ?,
        ?, ?, ?,
        ?, ?, ?, ?, ?, ?,
        ?, ?,
        ?, ?, ?
      )`,
      [
        p.name,
        p.slug,
        p.description,
        p.long_description,
        p.materials,
        p.care_instructions,
        JSON.stringify(p.specifications || []),
        p.additional_info,
        p.weight,
        p.warranty,
        p.admin_email,
        p.admin_name,
        p.admin_number,
        p.price,
        p.discount_price,
        p.stock_quantity,
        p.category,
        p.brand,
        p.packing_standard,
        p.video_url || "",
        p.type || "own",
        p.affiliate_link || "",
        JSON.stringify(p.product_images || []),
        JSON.stringify(p.tags || []),
        JSON.stringify(p.colors || []),
        JSON.stringify(p.sizes || []),
        JSON.stringify(p.features || []),
        JSON.stringify(p.variants || []),
        JSON.stringify(p.delivery_charges || []),
        p.default_delivery_charge ?? 50,
        p.is_featured ? 1 : 0,
        p.is_new_arrival ? 1 : 0,
        p.status || "active",
      ],
    );
    inserted++;
    console.log(`  ✅ Created product: ${p.name}`);
  }

  console.log(
    `✅ Products — ${inserted} inserted, ${skipped} already existed.`,
  );
}

// ==================== MAIN ====================
async function seedAll() {
  try {
    await seedAdmin();
    await seedCategories();
    await seedBrands();
    await seedProducts();
    console.log("\n🎉 All seeds completed successfully.\n");
  } catch (err) {
    console.error("❌ Seed failed:", err.message);
    process.exitCode = 1;
  } finally {
    await db.end();
  }
}

seedAll();
