import Address from "../models/Address.js";

// Add Address
export const addAddress = async (req, res) => {
  try {
    const { address } = req.body;
    const userId = req.user._id;   // ✅ FIX

    await Address.create({ ...address, userId });

    res.status(201).json({ success: true, message: "Address Added Successfully" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get Addresses
export const getAddresses = async (req, res) => {
  try {
    const userId = req.user._id;   // ✅ FIX
    const addresses = await Address.find({ userId });
    res.status(200).json({ success: true, addresses });
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Delete Address
export const deleteAddress = async (req, res) => {
  try {
    const { id } = req.params;
    await Address.findByIdAndDelete(id);
    res.json({ success: true, message: "Address Deleted Successfully" });
  } catch (error) {       
    console.log(error); 
    res.status(500).json({ success: false, message: error.message });
  }
};
