import jwt from "jsonwebtoken";


//Login Seller Controller : api/seller/login
export const sellerLogin = async (req, res) => {
    try {
        const { email, password } = req.body;  

        if (!email || !password) {
            return  res.json({ success: false, message: "Email & Password Are Required" });
        }

        if (email !== process.env.SELLER_EMAIL || password !== process.env.SELLER_PASSWORD) {
            return res.json({ success: false, message: "Invalid Seller Credentials" });
        }       

        const sellerToken = jwt.sign({ email }, process.env.JWT_SECRET, { expiresIn: '1h' });

        res.cookie('sellerToken', sellerToken, {
            httpOnly: true,

            secure: process.env.NODE_ENV === 'production',
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict',
            maxAge: 3600000 // 1 hour
        }); 

        return res.json({ success: true, message: "Seller Logged In Successfully" });

    } catch (err) {
        console.error(err);
        res.json({ success: false, message: err.message });
    }
}   

//Seller Auth Check Controller : api/seller/check-auth
export const isSellerAuth = async (req, res) => {
    try {
        return res.json({ success: true, message: "Seller is Authorized" });
    } catch (err) {
        console.error(err);
        res.json({ success: false, message: err.message });
    }       
}    

//Logout Seller Controller : api/seller/logout
export const sellerLogout = async (req, res) => {
    try {   

        res.clearCookie('sellerToken', {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict',
        });     

        return res.json({ success: true, message: "Seller Logged Out Successfully" });
    } catch (err) {
        console.error(err);
        res.json({ success: false, message: err.message });
    }
}   


           

