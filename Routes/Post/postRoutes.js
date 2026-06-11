const express = require("express");
const {
  createPostCtrl,
  getSinglePostCtrl,
  getAllPostsCtrl,
  updatePostCtrl,
  deletePostCtrl,
  toggleLikesCtrl,
  toggleDislikesCtrl,
  numberOfViewsCtrl,
} = require("../../controllers/postCtrl");
const isLogin = require("../../middlewares/isLogin");
const storage = require("../../config/cloudinary");
const multer = require("multer")

const postRoutes = express.Router();

const upload = multer({ storage });

postRoutes.post("/createpost", isLogin, upload.single("photo"), createPostCtrl);
postRoutes.get("/singlepost/:id", isLogin, getSinglePostCtrl);
postRoutes.get("/allposts", isLogin, getAllPostsCtrl);
postRoutes.put("/updatepost/:id", isLogin, updatePostCtrl);
postRoutes.put("/togglelikes/:id", isLogin, toggleLikesCtrl);
postRoutes.put("/toggledislikes/:id", isLogin, toggleDislikesCtrl);
postRoutes.get("/numberofviews/:id", isLogin, numberOfViewsCtrl);
postRoutes.delete("/delete/:id", isLogin, deletePostCtrl);

module.exports = postRoutes;
