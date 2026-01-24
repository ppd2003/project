import User from '../models/User.js';

export const updateCart = async (req, res)=>{
    try{
        const { cartItems, userId } = req.body;
        await User.findByIdAndUpdate(userId, { cart: cartItems });
        res.json({ success: true, message: "Cart Updated Successfully" });
    }   catch(err){
        res.status(500).json({ success: false, message: err.message });
    }
}