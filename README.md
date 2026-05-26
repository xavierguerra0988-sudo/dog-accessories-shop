require('dotenv').config();
const mongoose = require('mongoose');
const connectDatabase = require('./config/database');
const Product = require('./models/Product');
const User = require('./models/User');

connectDatabase();

const seedData = async () => {
  try {
    await Product.deleteMany({});
    await User.deleteMany({});

    const admin = await User.create({
      name: 'Admin',
      email: 'admin@doggyshop.com',
      password: 'admin123',
      role: 'admin',
    });

    const products = [
      {
        name: 'Collar de Cuero Premium',
        description: 'Collar de cuero genuino ajustable para perros medianos y grandes',
        price: 25.99,
        image: 'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?auto=format&fit=crop&w=500&q=80',
        category: 'Collares',
        stock: 50,
      },
      {
        name: 'Correa Retráctil 5m',
        description: 'Correa extensible hasta 5 metros con sistema de bloqueo seguro',
        price: 18.50,
        image: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=500&q=80',
        category: 'Correas',
        stock: 30,
      },
      {
        name: 'Cama Ortopédica Deluxe',
        description: 'Cama con memory foam para el descanso óptimo de tu mascota',
        price: 49.99,
        image: 'https://images.unsplash.com/photo-1591946614720-90a587da4a36?auto=format&fit=crop&w=500&q=80',
        category: 'Camas',
        stock: 20,
      },
      {
        name: 'Juguete Mordedor Resistente',
        description: 'Juguete de goma natural resistente para perros activos',
        price: 12.99,
        image: 'https://images.unsplash.com/photo-1576201836106-db1758fd1c97?auto=format&fit=crop&w=500&q=80',
        category: 'Juguetes',
        stock: 100,
      },
      {
        name: 'Plato Acero Inoxidable',
        description: 'Plato antideslizante de acero inoxidable de alta calidad',
        price: 15.00,
        image: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=500&q=80',
        category: 'Alimentación',
        stock: 75,
      },
      {
        name: 'Ropa Impermeable Talla M',
        description: 'Chubasquero impermeable para paseos bajo la lluvia',
        price: 32.00,
        image: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=500&q=80',
        category: 'Ropa',
        stock: 25,
      },
      {
        name: 'Shampoo Natural Avena',
        description: 'Shampoo hipoalergénico con avena para pieles sensibles',
        price: 14.50,
        image: 'https://images.unsplash.com/photo-1585846416120-3a7354ed7d39?auto=format&fit=crop&w=500&q=80',
        category: 'Higiene',
        stock: 60,
      },
      {
        name: 'Transportín Plegable',
        description: 'Transportín ligero y plegable para viajes seguros',
        price: 45.00,
        image: 'https://images.unsplash.com/photo-1596492784531-6e6eb5ea9205?auto=format&fit=crop&w=500&q=80',
        category: 'Otros',
        stock: 15,
      },
    ];

    await Product.insertMany(products);

    console.log('Database seeded successfully!');
    console.log(`Admin user: admin@doggyshop.com / admin123`);
    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seedData();