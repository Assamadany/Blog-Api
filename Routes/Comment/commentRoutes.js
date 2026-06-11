const express = require("express");

const {
  createCommentCtrl,
  getSingleCommentCtrl,
  updateCommentCtrl,
  getAllCommentsCtrl,
  deletecommentCtrl,
} = require("../../controllers/commentCtrl");
const isLogin = require("../../middlewares/isLogin");
const commentRoutes = express.Router();

commentRoutes.post("/createcomment", isLogin, createCommentCtrl);
commentRoutes.get("/singlecomment/:id", isLogin, getSingleCommentCtrl);
commentRoutes.put("/updatecomment/:id", isLogin, updateCommentCtrl);
commentRoutes.get("/allcomments", isLogin, getAllCommentsCtrl);
commentRoutes.delete("/deletecomment/:id", isLogin, deletecommentCtrl);
module.exports = commentRoutes;
