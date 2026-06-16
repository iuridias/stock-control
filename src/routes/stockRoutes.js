const express = require('express');
const router = express.Router();
const {
  registerMovement,
  adjustStock,
  getStockHistory,
} = require('../controllers/stockController');
const { protect } = require('../middlewares/authMiddleware');

router.use(protect);

router.post('/movimentacao', registerMovement);
router.post('/ajuste', adjustStock);

router.get('/historico', getStockHistory);

module.exports = router;
