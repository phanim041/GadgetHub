
export let brands = [
  'All items',
  'Apple',
  'Samsung',
  'Sony',
  'OnePlus',
  'boAt',
  'JBL',
  'Dell'
]

export let categories = [
  'All products',
  'Mobiles',
  'Laptops',
  'Tablets',
  'Earbuds',
  'Headphones',
  'Smart Watches',
  'Speakers',
  'TVs',
  'Cameras',
  'Gaming',
  'Accessories'
]


export let categoryStyle = {

  'Mobiles': {
    icon: '📱',
    bg: 'bg-blue-100',
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600'
  },

  'Laptops': {
    icon: '💻',
    bg: 'bg-gray-200',
    image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600'
  },

  'Tablets': {
    icon: '📲',
    bg: 'bg-indigo-100',
    image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600'
  },

  'Earbuds': {
    icon: '🎵',
    bg: 'bg-pink-100',
    image: 'https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=600'
  },

  'Headphones': {
    icon: '🎧',
    bg: 'bg-purple-100',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600'
  },

  'Smart Watches': {
    icon: '⌚',
    bg: 'bg-green-100',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600'
  },

  'Speakers': {
    icon: '🔊',
    bg: 'bg-orange-100',
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600'
  },

  'TVs': {
    icon: '📺',
    bg: 'bg-slate-200',
    image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=600'
  },

  'Cameras': {
    icon: '📷',
    bg: 'bg-yellow-100',
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600'
  },

  'Gaming': {
    icon: '🎮',
    bg: 'bg-red-100',
    image: 'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=600'
  },

  'Accessories': {
    icon: '🔌',
    bg: 'bg-teal-100',
    image: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=600'
  }

}

export let products = [
  { id: 1, name: 'iPhone 15', brand: 'Apple', category: 'Mobiles', color: 'Black', price: 69900 },
  { id: 2, name: 'Samsung Galaxy S24', brand: 'Samsung', category: 'Mobiles', color: 'Violet', price: 74999 },
  { id: 3, name: 'OnePlus 12', brand: 'OnePlus', category: 'Mobiles', color: 'Green', price: 64999 },
  { id: 4, name: 'MacBook Air M2', brand: 'Apple', category: 'Laptops', color: 'Silver', price: 99900 },
  { id: 5, name: 'Galaxy Book3', brand: 'Samsung', category: 'Laptops', color: 'Graphite', price: 89990 },
  { id: 6, name: 'Dell Inspiron 15', brand: 'Dell', category: 'Laptops', color: 'Silver', price: 55990 },
  { id: 7, name: 'iPad 10th Gen', brand: 'Apple', category: 'Tablets', color: 'Blue', price: 39900 },
  { id: 8, name: 'Galaxy Tab S9', brand: 'Samsung', category: 'Tablets', color: 'Beige', price: 72999 },
  { id: 9, name: 'AirPods Pro', brand: 'Apple', category: 'Earbuds', color: 'White', price: 24900 },
  { id: 10, name: 'Galaxy Buds2', brand: 'Samsung', category: 'Earbuds', color: 'Black', price: 9999 },
  { id: 11, name: 'Nord Buds', brand: 'OnePlus', category: 'Earbuds', color: 'Black', price: 2999 },
  { id: 12, name: 'Airdopes 141', brand: 'boAt', category: 'Earbuds', color: 'Blue', price: 1299 },
  { id: 13, name: 'Sony WH-1000XM5', brand: 'Sony', category: 'Headphones', color: 'Black', price: 29990 },
  { id: 14, name: 'Rockerz 450', brand: 'boAt', category: 'Headphones', color: 'Red', price: 1499 },
  { id: 15, name: 'JBL Tune 520BT', brand: 'JBL', category: 'Headphones', color: 'Blue', price: 3999 },
  { id: 16, name: 'Galaxy Watch6', brand: 'Samsung', category: 'Smart Watches', color: 'Silver', price: 29999 },
  { id: 17, name: 'Apple Watch SE', brand: 'Apple', category: 'Smart Watches', color: 'Midnight', price: 29900 },
  { id: 18, name: 'boAt Wave Call', brand: 'boAt', category: 'Smart Watches', color: 'Black', price: 1799 },
  { id: 19, name: 'JBL Flip 6', brand: 'JBL', category: 'Speakers', color: 'Black', price: 9999 },
  { id: 20, name: 'Sony SRS-XB13', brand: 'Sony', category: 'Speakers', color: 'Blue', price: 3990 },
  { id: 21, name: 'boAt Stone 352', brand: 'boAt', category: 'Speakers', color: 'Black', price: 1999 },
  { id: 22, name: 'Sony Bravia 43 inch', brand: 'Sony', category: 'TVs', color: 'Black', price: 41990 },
  { id: 23, name: 'Samsung Crystal 43 inch', brand: 'Samsung', category: 'TVs', color: 'Black', price: 31990 },
  { id: 24, name: 'Sony Alpha ZV-E10', brand: 'Sony', category: 'Cameras', color: 'Black', price: 59990 },
  { id: 25, name: 'Sony Cyber-shot ZV-1', brand: 'Sony', category: 'Cameras', color: 'Black', price: 52990 },
  { id: 26, name: 'PlayStation 5', brand: 'Sony', category: 'Gaming', color: 'White', price: 49990 },
  { id: 27, name: 'DualSense Controller', brand: 'Sony', category: 'Gaming', color: 'White', price: 5990 },
  { id: 28, name: 'Power Bank 20000mAh', brand: 'boAt', category: 'Accessories', color: 'Black', price: 1999 },
  { id: 29, name: '65W Fast Charger', brand: 'Samsung', category: 'Accessories', color: 'White', price: 2499 },
  { id: 30, name: 'Dell Wireless Mouse', brand: 'Dell', category: 'Accessories', color: 'Black', price: 899 }
]
