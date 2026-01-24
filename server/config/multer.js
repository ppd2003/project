import multer from "multer";

const storage = multer.memoryStorage(); // No local folder needed!
const upload = multer({ storage });

export default upload;