import express from 'express';
import upload from '../config/multer.js';
import authSeller from '../middlewares/AuthSeller.js';

import {
  addProduct,
  getAllProducts,
  getProductById,
  changeStock
} from '../controllers/productController.js';

const productRouter = express.Router();

productRouter.post(
  '/add',
  authSeller,
  upload.array('images'),
  addProduct
);

productRouter.get('/list', getAllProducts);
productRouter.get('/:id', getProductById);
productRouter.post('/stock', authSeller, changeStock);

export default productRouter;
