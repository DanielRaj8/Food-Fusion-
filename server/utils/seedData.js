import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import User from '../models/User.js';
import Category from '../models/Category.js';
import Food from '../models/Food.js';
import Coupon from '../models/Coupon.js';

dotenv.config();

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB for seeding');

    // Clear existing data
    await User.deleteMany({});
    await Category.deleteMany({});
    await Food.deleteMany({});
    await Coupon.deleteMany({});
    console.log('🗑️  Cleared existing data');

    // Create admin user
    const adminUser = await User.create({
      name: 'Admin',
      email: 'admin@foodfusion.com',
      password: 'admin123',
      role: 'admin',
      phone: '+91 9876543210',
    });

    // Create test user
    const testUser = await User.create({
      name: 'John Doe',
      email: 'john@example.com',
      password: 'user123',
      role: 'user',
      phone: '+91 9876543211',
      addresses: [{
        label: 'Home',
        street: '123 MG Road',
        city: 'Mumbai',
        state: 'Maharashtra',
        zipCode: '400001',
        isDefault: true,
      }],
    });

    console.log('👤 Users created');

    // Create categories
    const categories = await Category.insertMany([
      { name: 'Burgers', icon: '🍔', description: 'Juicy handcrafted burgers', sortOrder: 1 },
      { name: 'Pizza', icon: '🍕', description: 'Wood-fired artisan pizzas', sortOrder: 2 },
      { name: 'Sushi', icon: '🍣', description: 'Fresh Japanese sushi rolls', sortOrder: 3 },
      { name: 'Pasta', icon: '🍝', description: 'Authentic Italian pasta', sortOrder: 4 },
      { name: 'Salads', icon: '🥗', description: 'Fresh and healthy salads', sortOrder: 5 },
      { name: 'Desserts', icon: '🍰', description: 'Sweet treats and desserts', sortOrder: 6 },
      { name: 'Beverages', icon: '🥤', description: 'Refreshing drinks', sortOrder: 7 },
      { name: 'Indian', icon: '🍛', description: 'Authentic Indian cuisine', sortOrder: 8 },
    ]);

    console.log('📂 Categories created');

    // Create foods
    const foods = await Food.insertMany([
      // Burgers
      {
        name: 'Classic Smash Burger',
        description: 'Double smashed beef patties with melted American cheese, caramelized onions, pickles, and our signature FoodFusion sauce on a toasted brioche bun.',
        price: 299,
        images: ['https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500'],
        category: categories[0]._id,
        ingredients: ['Beef Patty', 'American Cheese', 'Brioche Bun', 'Caramelized Onions', 'Pickles', 'Signature Sauce'],
        nutritionalInfo: { calories: 650, protein: '35g', carbs: '45g', fat: '38g', fiber: '3g' },
        rating: 4.8, numReviews: 124, isFeatured: true, isVeg: false, spiceLevel: 'mild', preparationTime: '15-20 min', discount: 10,
        tags: ['bestseller', 'burger', 'cheese'],
      },
      {
        name: 'Spicy Jalapeño Burger',
        description: 'Flame-grilled beef patty with pepper jack cheese, fresh jalapeños, crispy onion rings, and chipotle mayo.',
        price: 349,
        images: ['https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=500'],
        category: categories[0]._id,
        ingredients: ['Beef Patty', 'Pepper Jack Cheese', 'Jalapeños', 'Onion Rings', 'Chipotle Mayo'],
        nutritionalInfo: { calories: 720, protein: '38g', carbs: '48g', fat: '42g', fiber: '4g' },
        rating: 4.6, numReviews: 89, isFeatured: false, isVeg: false, spiceLevel: 'hot', preparationTime: '18-25 min',
        tags: ['spicy', 'burger'],
      },
      {
        name: 'Veggie Supreme Burger',
        description: 'Crispy plant-based patty with avocado, roasted peppers, vegan cheese, and herb aioli on a whole wheat bun.',
        price: 279,
        images: ['https://images.unsplash.com/photo-1520072959219-c595e6cdc07a?w=500'],
        category: categories[0]._id,
        ingredients: ['Plant Patty', 'Avocado', 'Roasted Peppers', 'Vegan Cheese', 'Herb Aioli'],
        nutritionalInfo: { calories: 480, protein: '22g', carbs: '52g', fat: '24g', fiber: '8g' },
        rating: 4.5, numReviews: 67, isFeatured: true, isVeg: true, spiceLevel: 'mild', preparationTime: '15-20 min',
        tags: ['veg', 'healthy', 'burger'],
      },
      // Pizza
      {
        name: 'Truffle Mushroom Pizza',
        description: 'Wood-fired pizza with truffle cream sauce, wild mushroom medley, fontina cheese, and fresh thyme. A gourmet masterpiece.',
        price: 549,
        images: ['https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500'],
        category: categories[1]._id,
        ingredients: ['Pizza Dough', 'Truffle Cream', 'Wild Mushrooms', 'Fontina Cheese', 'Thyme'],
        nutritionalInfo: { calories: 820, protein: '28g', carbs: '72g', fat: '45g', fiber: '5g' },
        rating: 4.9, numReviews: 203, isFeatured: true, isVeg: true, spiceLevel: 'mild', preparationTime: '20-30 min', discount: 15,
        tags: ['bestseller', 'pizza', 'gourmet', 'truffle'],
      },
      {
        name: 'Pepperoni Inferno',
        description: 'Loaded with spicy pepperoni, mozzarella, red chili flakes, and drizzled with hot honey on a perfectly charred crust.',
        price: 499,
        images: ['https://images.unsplash.com/photo-1628840042765-356cda07504e?w=500'],
        category: categories[1]._id,
        ingredients: ['Pizza Dough', 'Pepperoni', 'Mozzarella', 'Hot Honey', 'Chili Flakes'],
        nutritionalInfo: { calories: 890, protein: '35g', carbs: '68g', fat: '52g', fiber: '4g' },
        rating: 4.7, numReviews: 156, isFeatured: true, isVeg: false, spiceLevel: 'hot', preparationTime: '20-30 min',
        tags: ['spicy', 'pizza', 'pepperoni'],
      },
      // Sushi
      {
        name: 'Dragon Roll',
        description: 'Inside-out roll with shrimp tempura, avocado, eel on top, drizzled with unagi sauce and sesame seeds.',
        price: 699,
        images: ['https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=500'],
        category: categories[2]._id,
        ingredients: ['Sushi Rice', 'Nori', 'Shrimp Tempura', 'Avocado', 'Eel', 'Unagi Sauce'],
        nutritionalInfo: { calories: 420, protein: '25g', carbs: '55g', fat: '15g', fiber: '3g' },
        rating: 4.8, numReviews: 98, isFeatured: true, isVeg: false, spiceLevel: 'mild', preparationTime: '20-25 min',
        tags: ['sushi', 'japanese', 'seafood'],
      },
      {
        name: 'Rainbow Maki Platter',
        description: 'Assorted sushi rolls topped with fresh salmon, tuna, avocado, and mango. Served with wasabi and ginger.',
        price: 899,
        images: ['https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?w=500'],
        category: categories[2]._id,
        ingredients: ['Sushi Rice', 'Salmon', 'Tuna', 'Avocado', 'Mango', 'Wasabi', 'Ginger'],
        nutritionalInfo: { calories: 550, protein: '32g', carbs: '60g', fat: '18g', fiber: '4g' },
        rating: 4.9, numReviews: 145, isFeatured: true, isVeg: false, spiceLevel: 'mild', preparationTime: '25-35 min', discount: 5,
        tags: ['sushi', 'premium', 'platter'],
      },
      // Pasta
      {
        name: 'Lobster Truffle Linguine',
        description: 'Al dente linguine tossed in a luxurious truffle cream sauce with fresh lobster meat, cherry tomatoes, and parmesan.',
        price: 749,
        images: ['https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=500'],
        category: categories[3]._id,
        ingredients: ['Linguine', 'Lobster', 'Truffle Cream', 'Cherry Tomatoes', 'Parmesan'],
        nutritionalInfo: { calories: 680, protein: '30g', carbs: '62g', fat: '34g', fiber: '4g' },
        rating: 4.7, numReviews: 87, isFeatured: true, isVeg: false, spiceLevel: 'mild', preparationTime: '25-35 min',
        tags: ['pasta', 'premium', 'italian'],
      },
      {
        name: 'Spicy Arrabbiata Penne',
        description: 'Penne rigate in a fiery tomato sauce with garlic, red chili, fresh basil, and pecorino romano.',
        price: 349,
        images: ['https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=500'],
        category: categories[3]._id,
        ingredients: ['Penne', 'Tomato Sauce', 'Garlic', 'Red Chili', 'Basil', 'Pecorino'],
        nutritionalInfo: { calories: 520, protein: '18g', carbs: '68g', fat: '20g', fiber: '6g' },
        rating: 4.4, numReviews: 112, isFeatured: false, isVeg: true, spiceLevel: 'hot', preparationTime: '15-20 min',
        tags: ['pasta', 'spicy', 'italian'],
      },
      // Salads
      {
        name: 'Caesar Royale',
        description: 'Crisp romaine lettuce, shaved parmesan, garlic croutons, and grilled chicken with our house-made Caesar dressing.',
        price: 299,
        images: ['https://images.unsplash.com/photo-1546793665-c74683f339c1?w=500'],
        category: categories[4]._id,
        ingredients: ['Romaine Lettuce', 'Parmesan', 'Croutons', 'Grilled Chicken', 'Caesar Dressing'],
        nutritionalInfo: { calories: 380, protein: '28g', carbs: '22g', fat: '22g', fiber: '5g' },
        rating: 4.3, numReviews: 76, isFeatured: false, isVeg: false, spiceLevel: 'mild', preparationTime: '10-15 min',
        tags: ['salad', 'healthy', 'chicken'],
      },
      {
        name: 'Mediterranean Bowl',
        description: 'Quinoa base with roasted vegetables, feta cheese, hummus, olives, and a lemon-herb vinaigrette.',
        price: 329,
        images: ['https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500'],
        category: categories[4]._id,
        ingredients: ['Quinoa', 'Roasted Vegetables', 'Feta', 'Hummus', 'Olives', 'Lemon Vinaigrette'],
        nutritionalInfo: { calories: 420, protein: '15g', carbs: '48g', fat: '20g', fiber: '10g' },
        rating: 4.6, numReviews: 93, isFeatured: true, isVeg: true, spiceLevel: 'mild', preparationTime: '12-18 min',
        tags: ['salad', 'healthy', 'veg', 'mediterranean'],
      },
      // Desserts
      {
        name: 'Molten Chocolate Lava Cake',
        description: 'Warm dark chocolate cake with a gooey molten center, served with vanilla bean ice cream and raspberry coulis.',
        price: 349,
        images: ['https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=500'],
        category: categories[5]._id,
        ingredients: ['Dark Chocolate', 'Butter', 'Eggs', 'Vanilla Ice Cream', 'Raspberry Coulis'],
        nutritionalInfo: { calories: 580, protein: '8g', carbs: '62g', fat: '35g', fiber: '3g' },
        rating: 4.9, numReviews: 234, isFeatured: true, isVeg: true, spiceLevel: 'mild', preparationTime: '15-20 min', discount: 0,
        tags: ['dessert', 'chocolate', 'bestseller'],
      },
      {
        name: 'Tiramisu',
        description: 'Classic Italian dessert with layers of espresso-soaked ladyfingers, mascarpone cream, and cocoa powder.',
        price: 299,
        images: ['https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=500'],
        category: categories[5]._id,
        ingredients: ['Ladyfingers', 'Mascarpone', 'Espresso', 'Cocoa Powder', 'Eggs'],
        nutritionalInfo: { calories: 450, protein: '10g', carbs: '48g', fat: '25g', fiber: '1g' },
        rating: 4.7, numReviews: 156, isFeatured: false, isVeg: true, spiceLevel: 'mild', preparationTime: '5 min (pre-made)',
        tags: ['dessert', 'italian', 'coffee'],
      },
      // Beverages
      {
        name: 'Mango Tango Smoothie',
        description: 'Fresh mango blended with yogurt, honey, and a hint of cardamom. Refreshingly tropical.',
        price: 199,
        images: ['https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?w=500'],
        category: categories[6]._id,
        ingredients: ['Mango', 'Yogurt', 'Honey', 'Cardamom', 'Ice'],
        nutritionalInfo: { calories: 220, protein: '6g', carbs: '45g', fat: '3g', fiber: '3g' },
        rating: 4.5, numReviews: 89, isFeatured: false, isVeg: true, spiceLevel: 'mild', preparationTime: '5 min',
        tags: ['beverage', 'smoothie', 'mango'],
      },
      {
        name: 'Iced Caramel Macchiato',
        description: 'Espresso layered with vanilla syrup, cold milk, and topped with caramel drizzle over ice.',
        price: 249,
        images: ['https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=500'],
        category: categories[6]._id,
        ingredients: ['Espresso', 'Milk', 'Vanilla Syrup', 'Caramel', 'Ice'],
        nutritionalInfo: { calories: 180, protein: '5g', carbs: '28g', fat: '6g', fiber: '0g' },
        rating: 4.4, numReviews: 112, isFeatured: false, isVeg: true, spiceLevel: 'mild', preparationTime: '5 min',
        tags: ['beverage', 'coffee', 'iced'],
      },
      // Indian
      {
        name: 'Butter Chicken',
        description: 'Tender chicken in a rich, creamy tomato-butter sauce with aromatic spices. Served with fragrant basmati rice.',
        price: 399,
        images: ['https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=500'],
        category: categories[7]._id,
        ingredients: ['Chicken', 'Tomato', 'Butter', 'Cream', 'Fenugreek', 'Basmati Rice'],
        nutritionalInfo: { calories: 650, protein: '35g', carbs: '55g', fat: '32g', fiber: '4g' },
        rating: 4.8, numReviews: 312, isFeatured: true, isVeg: false, spiceLevel: 'medium', preparationTime: '25-35 min', discount: 10,
        tags: ['indian', 'curry', 'bestseller', 'chicken'],
      },
      {
        name: 'Paneer Tikka Masala',
        description: 'Chargrilled paneer cubes in a smoky, spiced tomato gravy with bell peppers and onions.',
        price: 349,
        images: ['https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=500'],
        category: categories[7]._id,
        ingredients: ['Paneer', 'Tomato Gravy', 'Bell Peppers', 'Onions', 'Spices', 'Cream'],
        nutritionalInfo: { calories: 520, protein: '25g', carbs: '38g', fat: '30g', fiber: '5g' },
        rating: 4.6, numReviews: 189, isFeatured: true, isVeg: true, spiceLevel: 'medium', preparationTime: '20-30 min',
        tags: ['indian', 'veg', 'paneer', 'tikka'],
      },
      {
        name: 'Hyderabadi Biryani',
        description: 'Fragrant basmati rice layered with marinated meat, caramelized onions, saffron, and aromatic spices. Slow-cooked to perfection.',
        price: 449,
        images: ['https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=500'],
        category: categories[7]._id,
        ingredients: ['Basmati Rice', 'Chicken/Mutton', 'Saffron', 'Onions', 'Yogurt', 'Spices'],
        nutritionalInfo: { calories: 720, protein: '32g', carbs: '78g', fat: '28g', fiber: '4g' },
        rating: 4.9, numReviews: 287, isFeatured: true, isVeg: false, spiceLevel: 'medium', preparationTime: '35-45 min', discount: 5,
        tags: ['indian', 'biryani', 'bestseller', 'rice'],
      },
    ]);

    console.log(`🍽️  ${foods.length} food items created`);

    // Create coupons
    await Coupon.insertMany([
      {
        code: 'WELCOME50',
        description: 'Welcome offer - 50% off on first order',
        discountType: 'percentage',
        discount: 50,
        minOrder: 299,
        maxDiscount: 200,
        expiryDate: new Date('2027-12-31'),
        usageLimit: 1000,
      },
      {
        code: 'FUSION20',
        description: 'Get 20% off on orders above ₹500',
        discountType: 'percentage',
        discount: 20,
        minOrder: 500,
        maxDiscount: 300,
        expiryDate: new Date('2027-12-31'),
        usageLimit: 500,
      },
      {
        code: 'FLAT100',
        description: 'Flat ₹100 off on orders above ₹399',
        discountType: 'fixed',
        discount: 100,
        minOrder: 399,
        maxDiscount: 100,
        expiryDate: new Date('2027-06-30'),
        usageLimit: 200,
      },
    ]);

    console.log('🎟️  Coupons created');
    console.log('\n✅ Database seeded successfully!');
    console.log('\n📋 Test Credentials:');
    console.log('   Admin: admin@foodfusion.com / admin123');
    console.log('   User:  john@example.com / user123');

    process.exit(0);
  } catch (error) {
    console.error('❌ Seed error:', error.message);
    process.exit(1);
  }
};

seedData();
