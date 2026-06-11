//create category controller
const Category = require("../model/Category/category");
const User = require("../model/User/User");
const createCategoryCtrl = async (req, res) => {
  console.log(req.userAuth);
  //req.boby means
  const { title } = req.body;
  try {
    // find the user
    const author = await User.findById(req.userAuth);
    // create category
    const categoryCreated = await Category.create({
      title,
      user: author._id,
    });
    res.json({
      status: "success",
      data: categoryCreated,
    });
  } catch (error) {
    res.json(error.message);
  }
};

//get all categories
const getAllCategoriesCtrl = async (req, res) => {
  try {
    const categories = await Category.find();
    res.json({
      status: "success",
      data: categories,
    });
  } catch (error) {
    res.json(error.message);
  }
};

//get single category

const getSingleCAtegoriesCtrl = async (req, res) => {
  try {
    const category = await Category.findById(req.params.id);
    res.json({
      status: "success",
      data: category,
    });
  } catch (error) {
    res.json(error.message);
  }
};

//category delete controller
const deleteCategoryCtrl = async (req, res) => {
  try {
    const categoryToDelete = await User.findById(req.userAuth);
    if (!categoryToDelete) {
      res.json({
        status: "error",
        message: "category not found",
      });
    }
    await Category.findByIdAndDelete(req.params.id);
    res.json({
      status: "success",
      message: "Category deleted successfully",
    });
  } catch (error) {
    res.json(error.message);
  }
};
module.exports = {
  createCategoryCtrl,
  getAllCategoriesCtrl,
  getSingleCAtegoriesCtrl,
  deleteCategoryCtrl,
};
