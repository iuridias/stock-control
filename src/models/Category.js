const mongoose = require('mongoose');

const categorySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'O nome da categoria é obrigatório'],
      unique: true,
      trim: true,
      maxlength: [50, 'O nome da categoria não pode ter mais que 50 caracteres'],
    },
    description: {
      type: String,
      trim: true,
      maxlength: [200, 'A descrição não pode ter mais que 200 caracteres'],
    },
  },
  {
    timestamps: true,
  }
);

const Category = mongoose.model('Category', categorySchema);

module.exports = Category;
