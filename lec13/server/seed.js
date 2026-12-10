const Product=require('./model/product');

const products = [
  {
    name: "Wireless Headphones",
    price: 1499,
    img: "https://images.unsplash.com/photo-1508127298518-6e4f4f4e6b80?w=500",
    description: "Comfortable wireless headphones with rich sound and long battery life."
  },
  {
    name: "Smart Watch",
    price: 2499,
    img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
    description: "A stylish smartwatch for tracking activity and everyday notifications."
  },
  {
    name: "Running Shoes",
    price: 1999,
    img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
    description: "Lightweight athletic shoes designed for daily walks and running."
  },
  {
    name: "Casual Backpack",
    price: 999,
    img: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500",
    description: "A versatile backpack for college, travel, and everyday essentials."
  },
  {
    name: "Sunglasses",
    price: 699,
    img: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500",
    description: "Modern sunglasses with a lightweight frame and timeless design."
  },
  {
    name: "Coffee Mug",
    price: 299,
    img: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=500",
    description: "A minimalist ceramic mug for coffee, tea, and your favorite drinks."
  },
  {
    name: "Desk Lamp",
    price: 799,
    img: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500",
    description: "A modern desk lamp for reading, studying, and working at night."
  },
  {
    name: "Travel Water Bottle",
    price: 399,
    img: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500",
    description: "A reusable water bottle for staying hydrated throughout the day."
  },
  {
    name: "Women's Handbag",
    price: 1299,
    img: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500",
    description: "An elegant everyday handbag with room for your essential items."
  },
  {
    name: "Mechanical Keyboard",
    price: 2799,
    img: "https://images.unsplash.com/photo-1595225476474-87563907a212?w=500",
    description: "A responsive keyboard for comfortable typing and gaming."
  },
  {
    name: "Bluetooth Speaker",
    price: 1199,
    img: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500",
    description: "A compact portable speaker for music at home or on the go."
  },
  {
    name: "Classic Wristwatch",
    price: 1799,
    img: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=500",
    description: "A classic wristwatch that complements casual and formal outfits."
  },
  {
    name: "Plant Pot",
    price: 349,
    img: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=500",
    description: "A decorative planter to bring a fresh touch of greenery indoors."
  },
  {
    name: "Scented Candle",
    price: 449,
    img: "https://images.unsplash.com/photo-1603006905003-be475563bc59?w=500",
    description: "A fragrant candle for creating a relaxing atmosphere at home."
  },
  {
    name: "Camera",
    price: 24999,
    img: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500",
    description: "A versatile digital camera for capturing travel, portraits, and everyday moments."
  }
];
async function seed(){
    // await Product.deleteMany({});
    await Product.insertMany(products);
    console.log('Data seeded successfully');
}
module.exports=seed;