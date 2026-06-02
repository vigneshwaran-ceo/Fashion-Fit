export const SHOP_INFO = {
  name: 'Fashion Fit',
  slogan: 'Where Style Meets Elegance',
  phone: '+91 98765 43210',
  email: 'hello@fashionfit.com',
  address: '123 Fashion Street, Style Avenue, Mumbai, Maharashtra 400001',
  whatsapp: '919876543210',
  businessHours: {
    weekdays: '10:00 AM - 9:00 PM',
    saturday: '10:00 AM - 8:00 PM',
    sunday: '11:00 AM - 6:00 PM',
  },
  social: {
    facebook: 'https://facebook.com/fashionfit',
    instagram: 'https://instagram.com/fashionfit',
    twitter: 'https://twitter.com/fashionfit',
    pinterest: 'https://pinterest.com/fashionfit',
  },
};

export const CATEGORIES = [
  { key: 'men', label: "Men's Wear", icon: '👔' },
  { key: 'women', label: "Women's Wear", icon: '👗' },
  { key: 'kids', label: "Kids Wear", icon: '🧒' },
];

export const STYLES = [
  { key: 'traditional', label: 'Traditional Wear', icon: '🏛️' },
  { key: 'casual', label: 'Casual Wear', icon: '👕' },
  { key: 'party', label: 'Party Wear', icon: '🎉' },
  { key: 'seasonal', label: 'Seasonal', icon: '🌸' },
];

export const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL', 'Free Size'];

export const ORDER_STATUSES = [
  { key: 'pending', label: 'Pending', color: 'warning' },
  { key: 'confirmed', label: 'Confirmed', color: 'primary' },
  { key: 'processing', label: 'Processing', color: 'info' },
  { key: 'shipped', label: 'Shipped', color: 'info' },
  { key: 'delivered', label: 'Delivered', color: 'success' },
  { key: 'cancelled', label: 'Cancelled', color: 'error' },
];

export const PLACEHOLDER_IMAGE = 'https://images.unsplash.com/photo-1558171013-2e4e026b0f42?w=400&h=500&fit=crop';
