const mongoose = require('mongoose');

const stockHistorySchema = new mongoose.Schema(
  {
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product',
      required: [true, 'O produto é obrigatório no histórico'],
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'O usuário que realizou a movimentação é obrigatório'],
    },
    type: {
      type: String,
      enum: {
        values: ['IN', 'OUT'],
        message: 'O tipo de movimentação deve ser IN (entrada) ou OUT (saída)',
      },
      required: [true, 'O tipo de movimentação é obrigatório'],
    },
    quantity: {
      type: Number,
      required: [true, 'A quantidade da movimentação é obrigatória'],
      min: [1, 'A quantidade movimentada deve ser pelo menos 1'],
    },
    reason: {
      type: String,
      required: [true, 'O motivo da movimentação é obrigatório'],
      trim: true,
      maxlength: [200, 'O motivo não pode ter mais que 200 caracteres'],
    },
  },
  {
    timestamps: true,
  }
);

const StockHistory = mongoose.model('StockHistory', stockHistorySchema);

module.exports = StockHistory;
