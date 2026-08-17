// openingStockRoutes.js
const express = require('express');
const router = express.Router();
const openingStockController = require('./openingStockController');



router.post(
  '/',
  openingStockController.createOpeningStock
);

router.get(
  '/',
  openingStockController.getOpeningStockList
);

router.get(
  '/:id',
  openingStockController.getOpeningStockById
);

router.get(
  '/item-stock/:business_unit_id',
  openingStockController.getItemStockByBranch
);

module.exports = router;