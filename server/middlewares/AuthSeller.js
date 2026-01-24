import jwt from 'jsonwebtoken';

const authSeller = (req, res, next) => {
  const { sellerToken } = req.cookies;

  if (!sellerToken) {
    return res.status(401).json({ success:false, message:"Not Authorized Seller" });
  }

  try {
    const tokenDecode = jwt.verify(sellerToken, process.env.JWT_SECRET);

    if (tokenDecode.email === process.env.SELLER_EMAIL) {
      next(); // 🔥 critical
    } else {
      return res.status(403).json({ success:false, message:"Not Authorized Seller" });
    }
  } catch (err) {
    return res.status(401).json({ success:false, message: err.message });
  }
};

export default authSeller;
