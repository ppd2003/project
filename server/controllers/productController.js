import Product from "../models/Product.js";
import { v2 as cloudinary } from 'cloudinary';


export const addProduct = async (req, res) => {
  try {
    // Check if productData is a string (JSON) or already an object
    const productData = typeof req.body.productData === 'string' 
      ? JSON.parse(req.body.productData) 
      : req.body;

    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ success: false, message: "Images are required" });
    }

    // Upload multiple images from Buffer to Cloudinary
    const imageUrls = await Promise.all(
      req.files.map((file) => {
        return new Promise((resolve, reject) => {
          const stream = cloudinary.uploader.upload_stream(
            { resource_type: "image", folder: "products" },
            (error, result) => {
              if (result) resolve(result.secure_url);
              else reject(error);
            }
          );
          stream.end(file.buffer);
        });
      })
    );

    await Product.create({
      ...productData,
      image: imageUrls, // Matches your array approach
    });

    res.status(201).json({ success: true, message: "Product Added Successfully" });
  } catch (err) {
    console.error("AddProduct Error:", err);
    res.status(500).json({ success: false, message: err.message });
  }
};

//Fetch all Products
export const getAllProducts = async (req, res) => {
  try {
    const products = await Product.find({});
    res.json({ success: true, products });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ success: false, message: "Product Not Found" });
    }
    res.json({ success: true, product });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const changeStock = async (req, res) => {
  try {
    const { id, inStock } = req.body;
    await Product.findByIdAndUpdate(id, { inStock });
    res.json({ success: true, message: "Product Stock Updated Successfully" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
