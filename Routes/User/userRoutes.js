const express = require("express");
const {
  userRegisterCtrl,
  userLoginCtrl,
  profileUploadctrl,
  getSingleUserCtrl,
  fetchAllUsersCtrl,
  profileViewersCtrl,
  followingUsersCtrl,
  unfollowCtrl,
  blockUserCtrl,
  unblockCtrl,
  adminBlockUserCtrl,
  adminUnBlockUserCtrl,
  updatePasswordCtrl,
  deleteUserAccountCtrl,
} = require("../../controllers/userCtrl");
const multer = require("multer");
const isLogin = require("../../middlewares/isLogin");
// const { orage } = require("../../../config/cloudinary");
const storage = require("../../config/cloudinary");
const isAdmin = require("../../middlewares/isAdmin");
const userRoutes = express.Router();
const upload = multer({ storage });

userRoutes.post("/register", userRegisterCtrl);
userRoutes.post("/login", userLoginCtrl);
userRoutes.get("/", fetchAllUsersCtrl);
userRoutes.put("/updatepassword", isLogin, updatePasswordCtrl);
userRoutes.get("/followingusers/:id", isLogin, followingUsersCtrl);
userRoutes.get("/profileviewers/:id", isLogin, profileViewersCtrl);
userRoutes.get("/unfollow/:id", isLogin, unfollowCtrl);
userRoutes.get("/blockuser/:id", isLogin, blockUserCtrl);
userRoutes.get("/unblock/:id", isLogin, unblockCtrl);
userRoutes.post(
  "/uploadprofilephoto",
  upload.single("profilePhoto"),
  isLogin,
  profileUploadctrl,
);
userRoutes.get("/profile/:id", isLogin, getSingleUserCtrl);
userRoutes.put("/admin/blockuser/:id", isLogin, isAdmin, adminBlockUserCtrl);
userRoutes.put("/admin/unblockuser/:id", isLogin, adminUnBlockUserCtrl);
userRoutes.delete("/delete-acct", isLogin, deleteUserAccountCtrl);

module.exports = userRoutes;
