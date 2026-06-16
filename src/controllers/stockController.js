const Product = require('../models/Product');
const StockHistory = require('../models/StockHistory');

const registerMovement = async (req, res) => {
  try {
    const { productId, type, quantity, reason } = req.body;

    if (!['IN', 'OUT'].includes(type)) {
      return res.status(400).json({ error: 'O tipo deve ser IN (entrada) ou OUT (saída)' });
    }

    if (!quantity || quantity <= 0) {
      return res.status(400).json({ error: 'A quantidade deve ser maior que zero' });
    }

    const product = await Product.findById(productId);

    if (!product) {
      return res.status(404).json({ error: 'Produto não encontrado' });
    }

    if (type === 'OUT' && product.quantity < quantity) {
      return res.status(400).json({
        error: `Estoque insuficiente. Quantidade atual: ${product.quantity}`,
      });
    }

    if (type === 'IN') {
      product.quantity += quantity;
    } else {
      product.quantity -= quantity;
    }

    const history = new StockHistory({
      product: product._id,
      user: req.user._id,
      type,
      quantity,
      reason,
    });

    await history.save();
    const updatedProduct = await product.save();

    res.status(201).json({
      message: 'Movimentação registrada com sucesso',
      product: updatedProduct,
      history,
    });
  } catch (error) {
    console.error(error);
    if (error.name === 'CastError') {
      return res.status(400).json({ error: 'ID do produto no formato inválido' });
    }
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(val => val.message);
      return res.status(400).json({ error: messages.join(', ') });
    }
    res.status(500).json({ error: 'Erro ao registrar movimentação' });
  }
};

const adjustStock = async (req, res) => {
  try {
    const { productId, newQuantity, reason } = req.body;

    if (newQuantity < 0) {
      return res.status(400).json({ error: 'A nova quantidade não pode ser negativa' });
    }

    const product = await Product.findById(productId);

    if (!product) {
      return res.status(404).json({ error: 'Produto não encontrado' });
    }

    const difference = newQuantity - product.quantity;

    if (difference === 0) {
      return res.status(400).json({ error: 'A nova quantidade é igual à atual. Nenhuma alteração feita.' });
    }

    const type = difference > 0 ? 'IN' : 'OUT';
    const absQuantity = Math.abs(difference);

    product.quantity = newQuantity;

    const history = new StockHistory({
      product: product._id,
      user: req.user._id,
      type,
      quantity: absQuantity,
      reason: reason || 'Ajuste manual de estoque',
    });

    await history.save();
    const updatedProduct = await product.save();

    res.status(201).json({
      message: 'Ajuste de estoque realizado com sucesso',
      product: updatedProduct,
      history,
    });
  } catch (error) {
    console.error(error);
    if (error.name === 'CastError') {
      return res.status(400).json({ error: 'ID do produto no formato inválido' });
    }
    res.status(500).json({ error: 'Erro ao realizar o ajuste de estoque' });
  }
};

const getStockHistory = async (req, res) => {
  try {
    const pageSize = Number(req.query.limit) || 20;
    const page = Number(req.query.page) || 1;

    const query = {};

    if (req.query.productId) {
      query.product = req.query.productId;
    }

    const count = await StockHistory.countDocuments(query);

    const history = await StockHistory.find(query)
      .populate('product', 'name sku')
      .populate('user', 'name email')
      .limit(pageSize)
      .skip(pageSize * (page - 1))
      .sort({ createdAt: -1 });

    res.json({
      history,
      page,
      pages: Math.ceil(count / pageSize),
      total: count,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Erro ao buscar o histórico de estoque' });
  }
};

module.exports = {
  registerMovement,
  adjustStock,
  getStockHistory,
};
