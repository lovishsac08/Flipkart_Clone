const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  await prisma.wishlistItem.deleteMany({});
  await prisma.orderItem.deleteMany({});
  await prisma.order.deleteMany({});
  await prisma.cartItem.deleteMany({});
  await prisma.product.deleteMany({});

  const user = await prisma.user.upsert({
    where: { email: 'default@user.com' },
    update: {},
    create: {
      email: 'default@user.com',
      name: 'Default User',
    },
  });

  const products = [
    // Mobiles
    {
      title: 'Apple iPhone 15 (Blue, 128 GB)',
      description: 'Dynamic Island bubbles up alerts and Live Activities. 48MP Main camera with 2x Telephoto. A16 Bionic chip. USB-C.',
      price: 79900.0,
      discountPercent: 12,
      rating: 4.6,
      stock: 50,
      category: 'Mobiles',
      images: ['https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&q=80'],
      specifications: { Brand: 'Apple', Color: 'Blue', Storage: '128 GB', Display: '6.1 inch Super Retina XDR' },
    },
    {
      title: 'Samsung Galaxy S24 Ultra 5G (Titanium Gray, 256 GB)',
      description: 'Meet Galaxy S24 Ultra, the ultimate form of Galaxy Ultra with a new titanium exterior and a 17.25cm (6.8") flat display.',
      price: 129999.0,
      discountPercent: 5,
      rating: 4.8,
      stock: 30,
      category: 'Mobiles',
      images: ['https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=800&q=80'],
      specifications: { Brand: 'Samsung', Color: 'Titanium Gray', Storage: '256 GB', Camera: '200MP + 50MP' },
    },
    {
      title: 'OnePlus 12R (Cool Blue, 128 GB)',
      description: 'Fastest Snapdragon ever. Exquisite design and 1.5K ProXDR Display with Dolby Vision.',
      price: 39999.0,
      discountPercent: 8,
      rating: 4.5,
      stock: 100,
      category: 'Mobiles',
      images: ['https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=800&q=80'],
      specifications: { Brand: 'OnePlus', Color: 'Cool Blue', Storage: '128 GB', RAM: '8 GB' },
    },
    {
      title: 'Realme 12 Pro 5G (Submarine Blue, 256 GB)',
      description: 'Capture clearer, sharper, and more vibrant photos with the 50MP Sony IMX890 OIS camera.',
      price: 25999.0,
      discountPercent: 20,
      rating: 4.4,
      stock: 120,
      category: 'Mobiles',
      images: ['https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=800&q=80'],
      specifications: { Brand: 'Realme', Color: 'Submarine Blue', Storage: '256 GB', RAM: '8 GB' },
    },

    // Laptops
    {
      title: 'Apple MacBook Air M2 (8GB/256GB SSD/Mac OS Monterey) Midnight',
      description: 'Supercharged by M2, the redesigned MacBook Air combines incredible performance and up to 18 hours of battery life.',
      price: 104900.0,
      discountPercent: 10,
      rating: 4.7,
      stock: 20,
      category: 'Laptops',
      images: ['https://rukminim2.flixcart.com/image/312/312/xif0q/computer/2/v/v/-original-imagfdeqter4sj2j.jpeg?q=70'],
      specifications: { Brand: 'Apple', Color: 'Midnight', RAM: '8 GB', Storage: '256 GB SSD' },
    },
    {
      title: 'HP Pavilion 14 Intel Core i5 12th Gen',
      description: 'High performance laptop with fingerprint reader, backlit keyboard and B&O Audio.',
      price: 66990.0,
      discountPercent: 15,
      rating: 4.3,
      stock: 45,
      category: 'Laptops',
      images: ['https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=800&q=80'],
      specifications: { Brand: 'HP', Processor: 'Core i5', RAM: '16 GB', Storage: '512 GB SSD' },
    },
    {
      title: 'Lenovo IdeaPad Slim 3 Intel Core i3 11th Gen',
      description: 'Thin and light laptop with Windows 11 Home & MS Office 2021.',
      price: 36990.0,
      discountPercent: 25,
      rating: 4.2,
      stock: 80,
      category: 'Laptops',
      images: ['https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=800&q=80'],
      specifications: { Brand: 'Lenovo', Processor: 'Core i3', RAM: '8 GB', Storage: '256 GB SSD' },
    },

    // Electronics
    {
      title: 'Sony WH-1000XM5 Bluetooth Headset',
      description: 'Industry Leading Noise Cancellation. Up to 30-hour battery life with quick charging. Ultra-comfortable.',
      price: 29990.0,
      discountPercent: 10,
      rating: 4.6,
      stock: 100,
      category: 'Electronics',
      images: ['https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=800&q=80'],
      specifications: { Brand: 'Sony', Color: 'Black', Type: 'Over-Ear' },
    },
    {
      title: 'Apple Watch Series 9 GPS 45mm Midnight Aluminium Case',
      description: 'Advanced health features, crash detection, and a brighter display.',
      price: 44900.0,
      discountPercent: 5,
      rating: 4.7,
      stock: 40,
      category: 'Electronics',
      images: ['https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=800&q=80'],
      specifications: { Brand: 'Apple', Color: 'Midnight', Display: 'OLED' },
    },
    {
      title: 'JBL Flip 6 Wireless Portable Bluetooth Speaker',
      description: 'IP67 waterproof and dustproof, 12 hours of playtime, and PartyBoost.',
      price: 9999.0,
      discountPercent: 18,
      rating: 4.4,
      stock: 150,
      category: 'Electronics',
      images: ['https://images.unsplash.com/photo-1545454675-3531b543be5d?w=800&q=80'],
      specifications: { Brand: 'JBL', Color: 'Black', Connectivity: 'Bluetooth' },
    },

    // Fashion
    {
      title: 'Nike Air Max 270',
      description: 'Men\'s Shoes. Nike\'s first lifestyle Air Max brings you style, comfort and big attitude.',
      price: 12495.0,
      discountPercent: 15,
      rating: 4.5,
      stock: 200,
      category: 'Fashion',
      images: ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80'],
      specifications: { Brand: 'Nike', Color: 'Black/Blue', Size: 'UK 9' },
    },
    {
      title: 'Adidas Ultraboost Light Running Shoes',
      description: 'Experience epic energy with the new Ultraboost Light, our lightest Ultraboost ever.',
      price: 16999.0,
      discountPercent: 10,
      rating: 4.7,
      stock: 60,
      category: 'Fashion',
      images: ['https://images.unsplash.com/photo-1518002171953-a080ee817e1f?w=800&q=80'],
      specifications: { Brand: 'Adidas', Color: 'White', Size: 'UK 8' },
    },
    {
      title: 'Puma Solid Men Bomber Jacket',
      description: 'Stylish lightweight bomber jacket for everyday casual wear.',
      price: 3499.0,
      discountPercent: 40,
      rating: 4.1,
      stock: 50,
      category: 'Fashion',
      images: ['https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&q=80'],
      specifications: { Brand: 'Puma', Color: 'Navy Blue', Size: 'L' },
    },
    {
      title: 'U.S. Polo Assn. Graphic Print Men Round Neck White T-Shirt',
      description: 'Classic fit graphic t-shirt made with breathable soft cotton.',
      price: 1199.0,
      discountPercent: 50,
      rating: 4.0,
      stock: 300,
      category: 'Fashion',
      images: ['https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80'],
      specifications: { Brand: 'U.S. Polo Assn.', Color: 'White', Fit: 'Regular' },
    }
  ];

  for (const p of products) {
    await prisma.product.create({ data: p });
  }
  
  console.log('Seeding complete!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
