import express from "express";
import { addAddress, getAddresses, deleteAddress } from "../controllers/addressController.js";
import authUser from "../middlewares/AuthUser.js"

const addressRouter = express.Router();

addressRouter.post('/add', authUser, addAddress)

addressRouter.get('/get', authUser, getAddresses)
addressRouter.delete('/:id', deleteAddress);

export default addressRouter;