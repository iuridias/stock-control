const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'O nome do produto é obrigatório'],
      trim: true,
      maxlength: [100, 'O nome do produto não pode ter mais que 100 caracteres'],
    },
    sku: {
      type: String,
      required: [true, 'O SKU do produto é obrigatório'],
      unique: true,
      trim: true,
      uppercase: true,
    },
    description: {
      type: String,
      required: [true, 'A descrição do produto é obrigatória'],
      trim: true,
    },
    size: {
      type: String,
      trim: true,
      default: 'Único',
    },
    color: {
      type: String,
      trim: true,
      default: 'Padrão',
    },
    price: {
      type: Number,
      required: [true, 'O preço do produto é obrigatório'],
      min: [0, 'O preço não pode ser negativo'],
    },
    quantity: {
      type: Number,
      required: [true, 'A quantidade em estoque é obrigatória'],
      min: [0, 'A quantidade não pode ser negativa'],
      default: 0,
    },
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Category',
      required: [true, 'A categoria do produto é obrigatória'],
    },
  },
  {
    timestamps: true,
  }
);

const Product = mongoose.model('Product', productSchema);

module.exports = Product;
