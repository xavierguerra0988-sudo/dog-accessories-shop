const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Por favor ingresa el nombre del producto'],
    trim: true,
  },
  description: {
    type: String,
    required: [true, 'Por favor ingresa la descripción del producto'],
  },
  price: {
    type: Number,
    required: [true, 'Por favor ingresa el precio del producto'],
    min: 0,
  },
  image: {
    type: String,
    default: 'https://via.placeholder.com/300',
  },
  category: {
    type: String,
    required: [true, 'Por favor ingresa la categoría'],
    enum: ['Collares', 'Correas', 'Camas', 'Juguetes', 'Alimentación', 'Ropa', 'Higiene', 'Otros'],
  },
  stock: {
    type: Number,
    required: [true, 'Por favor ingresa el stock'],
    min: 0,
    default: 0,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Product', productSchema);
