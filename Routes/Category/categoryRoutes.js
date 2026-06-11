const express = require("express");
const {
  createCategoryCtrl,
  getAllCategoriesCtrl,
  getSingleCAtegoriesCtrl,
  deleteCategoryCtrl,
} = require("../../controllers/categoryCtrl");
const isLogin = require("../../middlewares/isLogin");
const categoryRoutes = express.Router();

categoryRoutes.post("/createcategory", isLogin, createCategoryCtrl);
categoryRoutes.get("/allcategories", isLogin, getAllCategoriesCtrl);
categoryRoutes.get("/category/:id", isLogin, getSingleCAtegoriesCtrl);
categoryRoutes.delete("/category/:id", isLogin, deleteCategoryCtrl);
module.exports = categoryRoutes;
