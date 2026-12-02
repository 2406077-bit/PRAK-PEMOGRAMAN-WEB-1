import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import { promises as fs } from "fs";
import path from "path";

const prisma = new PrismaClient();

type SeedProduct = {
  name: string;
  slug: string;
  description: string;
  price: number;
  stock: number;
  category: string;
  accent: string;
  photo: { category: string; needle: string };
};

type DummyProduct = {
  title: string;
  category: string;
  images?: string[];
  thumbnail?: string;
};

const CATEGORIES = ["Elektronik", "Fashion", "Aksesoris", "Rumah Tangga", "Kesehatan & Kecantikan", "Olahraga"];

const products: SeedProduct[] = [
  {
    name: "Smartphone Android 128GB",
    slug: "smartphone-android-128gb",
    description:
      "Smartphone Android flagship dengan layar AMOLED 6.5 inci, kamera 50MP, baterai 5000mAh, dan penyimpanan 128GB. Cocok untuk sehari-hari dan kerja.",
    price: 3499000,
    stock: 25,
    category: "Elektronik",
    accent: "#4f46e5",
    photo: { category: "smartphones", needle: "samsung galaxy s10" },
  },
  {
    name: "Laptop Ultrabook 14 inci",
    slug: "laptop-ultrabook-14-inci",
    description:
      "Laptop tipis dan ringan 14 inci dengan prosesor terbaru, RAM 16GB, SSD 512GB, dan baterai tahan lama untuk produktivitas.",
    price: 12999000,
    stock: 10,
    category: "Elektronik",
    accent: "#0ea5e9",
    photo: { category: "laptops", needle: "dell" },
  },
  {
    name: "Wireless Earbuds TWS",
    slug: "wireless-earbuds-tws",
    description: "Earbuds nirkabel dengan noise cancellation, sound Hi-Fi, kotak charging, dan baterai 24 jam pemakaian.",
    price: 599000,
    stock: 50,
    category: "Elektronik",
    accent: "#06b6d4",
    photo: { category: "mobile-accessories", needle: "beats flex" },
  },
  {
    name: "Smart Watch Series",
    slug: "smart-watch-series",
    description: "Smartwatch dengan layar AMOLED, pelacak aktivitas, detak jantung, notifikasi pintar, dan tahan air.",
    price: 1799000,
    stock: 30,
    category: "Elektronik",
    accent: "#8b5cf6",
    photo: { category: "mobile-accessories", needle: "apple watch" },
  },
  {
    name: "Kaos Polos Cotton Combed 30s",
    slug: "kaos-polos-cotton-combed-30s",
    description:
      "Kaos polos bahan cotton combed 30s yang nyaman, adem, dan tahan lama. Tersedia berbagai warna. Cocok untuk kasual harian.",
    price: 99000,
    stock: 100,
    category: "Fashion",
    accent: "#f43f5e",
    photo: { category: "mens-shirts", needle: "short sleeve" },
  },
  {
    name: "Kemeja Flannel Pria",
    slug: "kemeja-flannel-pria",
    description: "Kemeja flannel pria bermotif kotak-kotak dengan bahan lembut dan potongan modern. Cocok untuk kasual dan semi-formal.",
    price: 249000,
    stock: 40,
    category: "Fashion",
    accent: "#ef4444",
    photo: { category: "mens-shirts", needle: "plaid" },
  },
  {
    name: "Sneakers Kanvas Pria Wanita",
    slug: "sneakers-kanvas-pria-wanita",
    description: "Sneakers kanvas ringan dan empuk, cocok untuk sekolah, kuliah, atau gaya harian. Tersedia berbagai ukuran.",
    price: 349000,
    stock: 35,
    category: "Fashion",
    accent: "#f97316",
    photo: { category: "mens-shoes", needle: "puma" },
  },
  {
    name: "Kacamata Hitam",
    slug: "kacamata-hitam",
    description: "Kacamata hitam dengan frame elegan dan lensa UV400. Melindungi mata dari sinar UV dan tampil keren.",
    price: 179000,
    stock: 60,
    category: "Aksesoris",
    accent: "#a16207",
    photo: { category: "sunglasses", needle: "black sun" },
  },
  {
    name: "Tas Ransel Laptop",
    slug: "tas-ransel-laptop",
    description: "Tas ransel ergonomis dengan kompartemen laptop 15 inci, banyak saku, dan bahan tahan air. Cocok untuk kerja dan kuliah.",
    price: 429000,
    stock: 20,
    category: "Aksesoris",
    accent: "#0d9488",
    photo: { category: "womens-bags", needle: "backpack" },
  },
  {
    name: "Kopi Arabika 250g",
    slug: "kopi-arabika-250g",
    description: "Biji kopi arabika pilihan, diseduh sempurna. Aroma kuat, rasa berimbang. Kemasan 250 gram.",
    price: 79000,
    stock: 200,
    category: "Rumah Tangga",
    accent: "#78350f",
    photo: { category: "groceries", needle: "coffee" },
  },
  {
    name: "Botol Minum Stainless 750ml",
    slug: "botol-minum-stainless-750ml",
    description: "Botol minum stainless steel 750ml tahan panas dingin, bebas BPA, dan mudah dibersihkan.",
    price: 129000,
    stock: 80,
    category: "Rumah Tangga",
    accent: "#64748b",
    photo: { category: "groceries", needle: "water" },
  },
  {
    name: "Sabun Organik 3pcs",
    slug: "sabun-organik-3pcs",
    description: "Paket 3 sabun organik dengan bahan alami, lembut untuk kulit, dan aroma nyaman.",
    price: 59000,
    stock: 150,
    category: "Kesehatan & Kecantikan",
    accent: "#16a34a",
    photo: { category: "skin-care", needle: "soap" },
  },
  {
    name: "Raket Tenis",
    slug: "raket-tenis",
    description: "Raket tenis profesional dengan rangka ringan dan area sweet spot lebar. Cocok untuk pemula hingga mahir.",
    price: 249000,
    stock: 45,
    category: "Olahraga",
    accent: "#2563eb",
    photo: { category: "sports-accessories", needle: "tennis racket" },
  },
];

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function productSvg(name: string, category: string, accent: string): string {
  const shortName = name.length > 22 ? name.slice(0, 21) + "..." : name;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400" role="img" aria-label="${escapeXml(name)}">
  <rect width="400" height="400" fill="#f8fafc"/>
  <rect x="32" y="32" width="336" height="336" rx="28" fill="${accent}"/>
  <circle cx="200" cy="170" r="64" fill="#ffffff"/>
  <text x="200" y="185" text-anchor="middle" font-family="sans-serif" font-size="44" font-weight="700" fill="${accent}">${escapeXml(shortName.charAt(0))}</text>
  <text x="200" y="290" text-anchor="middle" font-family="sans-serif" font-size="18" font-weight="600" fill="#ffffff">${escapeXml(shortName)}</text>
  <text x="200" y="320" text-anchor="middle" font-family="sans-serif" font-size="14" fill="#e2e8f0">${escapeXml(category)}</text>
</svg>`;
}

let dummyCache: DummyProduct[] | null = null;

async function getDummyProducts(): Promise<DummyProduct[]> {
  if (dummyCache) return dummyCache;
  try {
    const res = await fetch("https://dummyjson.com/products?limit=200");
    if (!res.ok) return [];
    const json = (await res.json()) as { products?: DummyProduct[] };
    dummyCache = json.products ?? [];
    return dummyCache;
  } catch {
    return [];
  }
}

function findDummyImage(all: DummyProduct[], category: string, needle: string): string | undefined {
  const target = needle.toLowerCase();
  const match =
    all.find((p) => p.category === category && p.title.toLowerCase().includes(target)) ??
    all.find((p) => p.category === category);
  return match ? match.images?.[0] ?? match.thumbnail : undefined;
}

async function downloadImage(url: string, destPath: string): Promise<boolean> {
  try {
    const res = await fetch(url);
    if (!res.ok) return false;
    const contentType = res.headers.get("content-type") ?? "";
    if (!contentType.startsWith("image/")) return false;
    const buffer = Buffer.from(await res.arrayBuffer());
    await fs.writeFile(destPath, buffer);
    return true;
  } catch {
    return false;
  }
}

async function main() {
  const imagesDir = path.join(process.cwd(), "public", "products");
  await fs.mkdir(imagesDir, { recursive: true });

  const dummy = await getDummyProducts();

  const heroSources = [
    findDummyImage(dummy, "home-decoration", ""),
    findDummyImage(dummy, "furniture", ""),
    findDummyImage(dummy, "kitchen-accessories", ""),
  ].filter((u): u is string => Boolean(u));
  for (const src of heroSources) {
    const ok = await downloadImage(src, path.join(process.cwd(), "public", "hero.jpg"));
    if (ok) break;
  }

  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.session.deleteMany();
  await prisma.user.deleteMany();
  await prisma.product.deleteMany();

  const adminHash = await bcrypt.hash("admin123", 10);
  await prisma.user.create({
    data: { name: "Admin Rio Store", email: "admin@riostore.com", passwordHash: adminHash, role: "ADMIN" },
  });

  const userHash = await bcrypt.hash("user123", 10);
  await prisma.user.create({
    data: { name: "Pelanggan Rio", email: "user@riostore.com", passwordHash: userHash, role: "USER" },
  });

  for (const product of products) {
    const svgPath = path.join(imagesDir, `${product.slug}.svg`);
    await fs.writeFile(svgPath, productSvg(product.name, product.category, product.accent), "utf8");

    const matchingUrl = findDummyImage(dummy, product.photo.category, product.photo.needle);
    let imagePath = `/products/${product.slug}.svg`;

    if (matchingUrl) {
      const ext = matchingUrl.includes(".webp") ? "webp" : matchingUrl.includes(".png") ? "png" : "jpg";
      const localRelative = `/products/${product.slug}.${ext}`;
      const downloaded = await downloadImage(matchingUrl, path.join(imagesDir, `${product.slug}.${ext}`));
      if (downloaded) imagePath = localRelative;
    }

    await prisma.product.create({
      data: {
        name: product.name,
        slug: product.slug,
        description: product.description,
        price: product.price,
        stock: product.stock,
        category: product.category,
        image: imagePath,
      },
    });
  }

  console.log(`Seeded ${products.length} products, ${CATEGORIES.length} categories, 1 admin + 1 user.`);
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
