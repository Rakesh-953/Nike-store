export const products = [
  {
    id: 1,
    name: 'Nike Air Max Dn',
    category: 'Men',
    price: 160,
    images: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1491553895911-0055eca6402d?q=80&w=1000&auto=format&fit=crop'
    ],
    hoverImage: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?q=80&w=1000&auto=format&fit=crop',
    description: 'The next generation of Air technology is here. The Air Max Dn features our new Dynamic Air unit system...',
    colors: ['#BA1212', '#000000', '#FFFFFF'],
    sizes: [7, 8, 9, 10, 11, 12],
    featured: true,
    rating: 4.8,
    reviews: 124,
    type: "Running",
  },
  {
    id: 2,
    name: 'Nike Air Pegasus 40',
    category: 'Running',
    price: 130,
    images: [
      'https://images.unsplash.com/photo-1605348532760-6753d2c43329?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1539185441755-769473a23570?q=80&w=1000&auto=format&fit=crop'
    ],
    hoverImage: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=1000&auto=format&fit=crop',
    description: 'Springy, responsive and reliable. The Pegasus 40 returns with our most cushioned ride yet.',
    colors: ['#111111', '#767676', '#FFFFFF'],
    sizes: [8, 9, 10, 11, 12],
    featured: true,
    rating: 4.7,
    reviews: 1200,
    type: "Running",
  },
  {
    id: 3,
    name: 'Air Jordan 1 High OG',
    category: 'Jordan',
    price: 180,
    images: [
      'https://images.unsplash.com/photo-1552346154-21d32810baa3?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1575537302964-96cd47c06b1b?q=80&w=1000&auto=format&fit=crop'
    ],
    hoverImage: 'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?q=80&w=1000&auto=format&fit=crop',
    description: 'The sneaker that started it all. The Air Jordan 1 High OG returns in the classic \"Chicago\" inspired colorway.',
    colors: ['#BA1212', '#111111', '#FFFFFF'],
    sizes: [9, 10, 11, 12, 13],
    featured: true,
    rating: 4.9,
    reviews: 890,
    type: "Lifestyle",
  },
  {
    id: 4,
    name: "Nike Invincible 3",
    price: 180,
    category: "Men",
    type: "Running",
    rating: 4.6,
    reviews: 210,
    description: "Maximum cushioning for maximum comfort. The Invincible 3 is designed to keep you running.",
    images: [
      "https://images.unsplash.com/photo-1491553895911-0055eca6402d?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1512374382149-4332c6c021f1?q=80&w=1000&auto=format&fit=crop"
    ],
    hoverImage: "https://images.unsplash.com/photo-1512374382149-4332c6c021f1?q=80&w=1000&auto=format&fit=crop",
    colors: ["#FF3300", "#000000", "#FFFFFF"],
    sizes: [7, 8, 9, 10, 11, 12, 13],
    featured: true
  },
  {
    id: 5,
    name: "Air Jordan 1 Low",
    price: 110,
    category: "Kids",
    type: "Lifestyle",
    rating: 4.8,
    reviews: 320,
    description: "Inspired by the original AJ1, this low-top edition keeps the iconic look.",
    images: [
      "https://images.unsplash.com/photo-1514989940723-e8e51635b782?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1579338559194-a162d19bf842?q=80&w=1000&auto=format&fit=crop"
    ],
    hoverImage: "https://images.unsplash.com/photo-1579338559194-a162d19bf842?q=80&w=1000&auto=format&fit=crop",
    colors: ["#FF0000", "#111111", "#FFFFFF"],
    sizes: [3, 4, 5, 6, 7],
    featured: false
  },
  {
    id: 6,
    name: "Nike Pegasus 40",
    price: 130,
    category: "Women",
    type: "Running",
    rating: 4.5,
    reviews: 1200,
    description: "A springy ride for every run. The Pegasus 40 returns with its signature reliability.",
    images: [
      "https://images.unsplash.com/photo-1539185441755-769473a23570?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1560769629-975ec94e6a86?q=80&w=1000&auto=format&fit=crop"
    ],
    hoverImage: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?q=80&w=1000&auto=format&fit=crop",
    colors: ["#FF66CC", "#FFFFFF", "#767676"],
    sizes: [5, 6, 7, 8, 9, 10],
    featured: false
  }
];

export const categories = [
  { name: "Men", image: "https://images.unsplash.com/photo-1556906781-9a412961c28c?q=80&w=1000&auto=format&fit=crop" },
  { name: "Women", image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1000&auto=format&fit=crop" },
  { name: "Kids", image: "/kids-category.webp" },
  { name: "Sneakers", image: "https://images.unsplash.com/photo-1516478177764-9fe5bd7e9717?q=80&w=1000&auto=format&fit=crop" }
];
