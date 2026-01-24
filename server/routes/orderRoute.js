import express from 'express'
import authUser from '../middlewares/AuthUser.js'
import authSeller from '../middlewares/AuthSeller.js'
import { getAllOrder, getUserOrder, placeOrder, placeOrderStripe } from '../controllers/orderController.js';

const orderRouter = express.Router();

orderRouter.post('/cod', authUser, placeOrder)
orderRouter.get('/user', authUser, getUserOrder)
orderRouter.get('/seller', authSeller, getAllOrder)
orderRouter.post('/stripe', authUser, placeOrderStripe)

export default orderRouter;