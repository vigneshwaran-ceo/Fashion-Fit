const mongoose = require('mongoose');
const User = require('../models/User');
const Product = require('../models/Product');
const Collection = require('../models/Collection');
const Offer = require('../models/Offer');
require('dotenv').config();

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB for seeding...');

    // Create admin user
    const existingAdmin = await User.findOne({ email: 'admin@fashionfit.com' });
    if (!existingAdmin) {
      await User.create({
        username: 'admin',
        email: 'admin@fashionfit.com',
        password: 'admin123',
        role: 'admin',
      });
      console.log('✅ Admin user created (admin@fashionfit.com / admin123)');
    } else {
      console.log('ℹ️  Admin user already exists');
    }

    // Seed Collections
    const collections = [
      { name: 'Summer Breeze 2026', description: 'Light and airy dresses for the perfect summer look', category: 'women', image: 'https://images.unsplash.com/photo-1495385794356-15371f348c31?w=800' },
      { name: 'Royal Heritage', description: 'Traditional wear that celebrates culture and elegance', category: 'all', image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800' },
      { name: 'Urban Street', description: 'Casual and trendy styles for everyday wear', category: 'men', image: 'https://images.unsplash.com/photo-1490114538077-0a7f8cb49891?w=800' },
      { name: 'Little Stars', description: 'Adorable outfits for your little ones', category: 'kids', image: 'https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?w=800' },
      { name: 'Evening Glamour', description: 'Stunning party wear for special occasions', category: 'women', image: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=800' },
    ];

    await Collection.deleteMany({});
    const createdCollections = await Collection.insertMany(collections);
    console.log(`✅ ${createdCollections.length} collections created`);

    // Seed Products
    const products = [
      {
        name: 'Floral Summer Maxi Dress',
        description: 'A beautiful floral maxi dress perfect for summer outings. Made with breathable cotton fabric featuring vibrant floral prints. The flowing silhouette flatters all body types while the adjustable waist tie ensures a perfect fit.',
        shortDescription: 'Breathable cotton maxi with vibrant floral prints',
        price: 2499,
        discountPrice: 1999,
        images: ['https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=600', 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=600'],
        category: 'women',
        style: 'casual',
        sizes: ['S', 'M', 'L', 'XL'],
        colors: [{ name: 'Floral Pink', hex: '#FFB6C1' }, { name: 'Sky Blue', hex: '#87CEEB' }],
        stock: 50,
        isFeatured: true,
        isTrending: true,
        collection: createdCollections[0]._id,
        ratings: [
          { name: 'Priya S.', rating: 5, review: 'Absolutely love this dress! The fabric is so comfortable.' },
          { name: 'Anita R.', rating: 4, review: 'Beautiful design, fits perfectly.' },
        ],
      },
      {
        name: 'Classic Silk Saree',
        description: 'An exquisite handwoven silk saree with traditional motifs. This masterpiece features intricate gold zari work on a rich silk base. Perfect for weddings, festivals, and special celebrations.',
        shortDescription: 'Handwoven silk with intricate gold zari work',
        price: 8999,
        discountPrice: 7499,
        images: ['https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600'],
        category: 'women',
        style: 'traditional',
        sizes: ['Free Size'],
        colors: [{ name: 'Royal Red', hex: '#8B0000' }, { name: 'Royal Blue', hex: '#1E3A5F' }],
        stock: 25,
        isFeatured: true,
        collection: createdCollections[1]._id,
        ratings: [
          { name: 'Meera K.', rating: 5, review: 'The quality of silk is outstanding. Worth every penny!' },
        ],
      },
      {
        name: 'Slim Fit Formal Shirt',
        description: 'Premium cotton formal shirt with a modern slim fit. Features a spread collar and single-button cuffs. Perfect for office wear or formal occasions.',
        shortDescription: 'Premium cotton slim fit with spread collar',
        price: 1499,
        images: ['https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=600'],
        category: 'men',
        style: 'casual',
        sizes: ['S', 'M', 'L', 'XL', 'XXL'],
        colors: [{ name: 'White', hex: '#FFFFFF' }, { name: 'Light Blue', hex: '#ADD8E6' }, { name: 'Black', hex: '#000000' }],
        stock: 100,
        isTrending: true,
        collection: createdCollections[2]._id,
        ratings: [
          { name: 'Rahul M.', rating: 4, review: 'Great fit and fabric quality.' },
        ],
      },
      {
        name: 'Designer Lehenga Choli',
        description: 'A stunning designer lehenga choli set with heavy embroidery work. Features a fully stitched blouse with matching dupatta. Perfect for weddings and grand celebrations.',
        shortDescription: 'Heavy embroidery lehenga with matching dupatta',
        price: 15999,
        discountPrice: 12999,
        images: ['https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=600'],
        category: 'women',
        style: 'party',
        sizes: ['S', 'M', 'L', 'XL'],
        colors: [{ name: 'Maroon Gold', hex: '#800020' }, { name: 'Emerald Green', hex: '#50C878' }],
        stock: 15,
        isFeatured: true,
        isTrending: true,
        collection: createdCollections[4]._id,
        ratings: [
          { name: 'Sakshi P.', rating: 5, review: 'Wore this at my reception. Got so many compliments!' },
          { name: 'Neha T.', rating: 5, review: 'Absolutely stunning piece. The embroidery is exquisite.' },
        ],
      },
      {
        name: 'Kids Ethnic Kurta Set',
        description: 'Adorable ethnic kurta pajama set for little boys. Made with soft cotton for maximum comfort. Features traditional block prints with a modern twist.',
        shortDescription: 'Soft cotton kurta pajama with block prints',
        price: 999,
        discountPrice: 799,
        images: ['https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?w=600'],
        category: 'kids',
        style: 'traditional',
        sizes: ['S', 'M', 'L'],
        colors: [{ name: 'Yellow', hex: '#FFD700' }, { name: 'Orange', hex: '#FF6347' }],
        stock: 40,
        isFeatured: true,
        collection: createdCollections[3]._id,
      },
      {
        name: 'Casual Denim Jacket',
        description: 'A versatile denim jacket that goes with everything. Classic wash with subtle distressing. Features two chest pockets and side pockets.',
        shortDescription: 'Classic wash denim with subtle distressing',
        price: 2999,
        images: ['https://images.unsplash.com/photo-1495105787522-5334e3ffa0ef?w=600'],
        category: 'men',
        style: 'casual',
        sizes: ['M', 'L', 'XL', 'XXL'],
        colors: [{ name: 'Classic Blue', hex: '#4169E1' }, { name: 'Dark Wash', hex: '#191970' }],
        stock: 35,
        isTrending: true,
        collection: createdCollections[2]._id,
      },
      {
        name: 'Embroidered Anarkali Suit',
        description: 'Elegant Anarkali suit with delicate thread embroidery. Flared silhouette with a fitted bodice. Comes with matching churidar and dupatta.',
        shortDescription: 'Delicate thread embroidery with flared silhouette',
        price: 4999,
        discountPrice: 3999,
        images: ['https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=600'],
        category: 'women',
        style: 'traditional',
        sizes: ['S', 'M', 'L', 'XL'],
        colors: [{ name: 'Peach', hex: '#FFDAB9' }, { name: 'Mint Green', hex: '#98FF98' }],
        stock: 30,
        isFeatured: true,
        collection: createdCollections[1]._id,
      },
      {
        name: 'Party Wear Sequin Dress',
        description: 'Dazzling sequin dress that catches every light. Features a bodycon fit with a sweetheart neckline. Perfect for cocktail parties and evening events.',
        shortDescription: 'Dazzling sequin bodycon with sweetheart neckline',
        price: 5499,
        images: ['https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=600'],
        category: 'women',
        style: 'party',
        sizes: ['XS', 'S', 'M', 'L'],
        colors: [{ name: 'Gold', hex: '#FFD700' }, { name: 'Silver', hex: '#C0C0C0' }, { name: 'Black', hex: '#000000' }],
        stock: 20,
        isTrending: true,
        collection: createdCollections[4]._id,
      },
      {
        name: 'Men\'s Sherwani Set',
        description: 'A regal sherwani set with heavy zardozi embroidery. Perfect for grooms and special occasions. Includes matching churidar and stole.',
        shortDescription: 'Heavy zardozi embroidery sherwani with stole',
        price: 12999,
        discountPrice: 10999,
        images: ['https://images.unsplash.com/photo-1490114538077-0a7f8cb49891?w=600'],
        category: 'men',
        style: 'traditional',
        sizes: ['M', 'L', 'XL', 'XXL'],
        colors: [{ name: 'Ivory', hex: '#FFFFF0' }, { name: 'Navy', hex: '#000080' }],
        stock: 10,
        isFeatured: true,
        collection: createdCollections[1]._id,
      },
      {
        name: 'Kids Princess Frock',
        description: 'A lovely princess frock for little girls. Features layers of tulle with sparkly details. Perfect for birthday parties and celebrations.',
        shortDescription: 'Layered tulle frock with sparkly details',
        price: 1499,
        discountPrice: 1199,
        images: ['https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?w=600'],
        category: 'kids',
        style: 'party',
        sizes: ['S', 'M', 'L'],
        colors: [{ name: 'Pink', hex: '#FFC0CB' }, { name: 'Lavender', hex: '#E6E6FA' }],
        stock: 45,
        isTrending: true,
        collection: createdCollections[3]._id,
      },
      {
        name: 'Boho Chic Midi Dress',
        description: 'A free-spirited boho midi dress with tassel details. Features a flattering wrap style with adjustable ties. Made from lightweight rayon for all-day comfort.',
        shortDescription: 'Lightweight rayon wrap dress with tassel details',
        price: 1999,
        images: ['https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=600'],
        category: 'women',
        style: 'casual',
        sizes: ['S', 'M', 'L', 'XL'],
        colors: [{ name: 'Terracotta', hex: '#CC7A5E' }, { name: 'Olive', hex: '#808000' }],
        stock: 60,
        collection: createdCollections[0]._id,
      },
      {
        name: 'Men\'s Polo T-Shirt',
        description: 'Classic polo t-shirt in premium pique cotton. Features a ribbed collar and two-button placket. Available in multiple vibrant colors.',
        shortDescription: 'Premium pique cotton with ribbed collar',
        price: 899,
        images: ['https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=600'],
        category: 'men',
        style: 'casual',
        sizes: ['S', 'M', 'L', 'XL', 'XXL'],
        colors: [{ name: 'Navy', hex: '#000080' }, { name: 'Red', hex: '#DC143C' }, { name: 'Green', hex: '#228B22' }],
        stock: 120,
        collection: createdCollections[2]._id,
      },
    ];

    await Product.deleteMany({});
    const createdProducts = await Product.insertMany(products);
    console.log(`✅ ${createdProducts.length} products created`);

    // Seed Offers
    const now = new Date();
    const offers = [
      {
        title: 'Summer Sale - Flat 30% Off',
        description: 'Get flat 30% off on all summer collection dresses. Limited time offer!',
        discountPercent: 30,
        type: 'current',
        startDate: new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000),
        endDate: new Date(now.getTime() + 14 * 24 * 60 * 60 * 1000),
        isActive: true,
        promoCode: 'SUMMER30',
        image: 'https://images.unsplash.com/photo-1607083206869-4c7672e72a8a?w=800',
      },
      {
        title: 'Festival Special - Up to 50% Off',
        description: 'Celebrate the festival season with amazing discounts on traditional wear!',
        discountPercent: 50,
        type: 'festival',
        startDate: new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000),
        endDate: new Date(now.getTime() + 21 * 24 * 60 * 60 * 1000),
        isActive: true,
        promoCode: 'FESTIVAL50',
        image: 'https://images.unsplash.com/photo-1607083206325-caf1edba7a0f?w=800',
      },
      {
        title: 'Buy 2 Get 1 Free',
        description: 'Buy any 2 items and get the third one absolutely free!',
        discountPercent: 33,
        type: 'current',
        startDate: new Date(now.getTime() - 3 * 24 * 60 * 60 * 1000),
        endDate: new Date(now.getTime() + 10 * 24 * 60 * 60 * 1000),
        isActive: true,
        promoCode: 'BUY2GET1',
        image: 'https://images.unsplash.com/photo-1607083206869-4c7672e72a8a?w=800',
      },
      {
        title: 'Monsoon Madness - 40% Off',
        description: 'Get ready for monsoon with our exciting collection at 40% off!',
        discountPercent: 40,
        type: 'upcoming',
        startDate: new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000),
        endDate: new Date(now.getTime() + 60 * 24 * 60 * 60 * 1000),
        isActive: true,
        promoCode: 'MONSOON40',
        image: 'https://images.unsplash.com/photo-1607083206325-caf1edba7a0f?w=800',
      },
    ];

    await Offer.deleteMany({});
    const createdOffers = await Offer.insertMany(offers);
    console.log(`✅ ${createdOffers.length} offers created`);

    console.log('\n🎉 Seed completed successfully!');
    console.log('Admin Login: admin@fashionfit.com / admin123');
    process.exit(0);
  } catch (error) {
    console.error('Seed failed:', error);
    process.exit(1);
  }
};

seedData();
