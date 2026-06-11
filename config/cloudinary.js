const cloudinary = require("cloudinary").v2;
const dotenv = require("dotenv").config();
const { CloudinaryStorage } = require("multer-storage-cloudinary");

// cloudinary configuration
cloudinary.config({
  cloud_name: process.env.cloud_name,
  api_key: process.env.API_KEY,
  api_secret: process.env.API_SECRET,
});

//instancce of cloudinary storage
const storage = new CloudinaryStorage({
  cloudinary,
  allowedFormats: ["jpg", "png", "jpeg"],
  params: {
    folder: "Blog_Api",
    transformation: [{ width: 500, height: 500, crop: "limit" }],
  },
});
module.exports = storage;
