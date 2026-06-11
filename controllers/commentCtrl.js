//create comment controller

const Comment = require("../model/Comment/Comment");
const User = require("../model/User/User");

const createCommentCtrl = async (req, res) => {
  console.log("incoming request", req.body);
  //get the comment from the request body
  const { title, description, post } = req.body;

  //   console.log(req.userAuth);
  //   console.log(`comment from the request body ${title}`);
  try {
    //find user
    const author = await User.findById(req.userAuth);
    //create comment
    const commentCreated = await Comment.create({
      title,
      user: author._id,
      description,
      post,
    });
    res.json({
      status: "success",
      data: commentCreated,
    });
  } catch (error) {
    res.json(error.message);
  }
};

// get single comment

const getSingleCommentCtrl = async (req, res) => {
  try {
    const comment = await Comment.findById(req.params.id);
    res.json({
      status: "success",
      data: comment,
    });
  } catch (error) {
    res.json(error.message);
  }
};

// get all cooments

const getAllCommentsCtrl = async (req, res) => {
  try {
    const comments = await Comment.find();
    res.json({
      status: "success",
      data: comments,
    });
  } catch (error) {
    res.json(error.message);
  }
};

//update comment

const updateCommentCtrl = async (req, res) => {
  const { title, description } = req.body;
  try {
    const commentToUpdate = await Comment.findById(req.params.id);
    if (!commentToUpdate) {
      res.json({
        status: "error",
        message: "comment not found",
      });
    }
    const commentUpdated = await Comment.findByIdAndUpdate(
      req.params.id,
      {
        title,
        description,
      },
      { new: true },
    );
    res.json({
      status: "success",
      data: commentUpdated,
    });
  } catch (error) {
    res.json(error.message);
  }
};

// delete comment

const deletecommentCtrl = async (req, res) => {
  try {
    const commentToDelete = await Comment.findByIdAndDelete(req.params.id);
    if (!commentToDelete) {
      res.json({
        status: "error",
        message: "comment not found",
      });
    }
    await Comment.findByIdAndDelete(req.params.id);
    res.json({
      status: "success",
      message: "comment deleted successfully",
    });
  } catch (error) {
    res.json(error.message);
  }
};

module.exports = {
  createCommentCtrl,
  getSingleCommentCtrl,
  updateCommentCtrl,
  getAllCommentsCtrl,
  deletecommentCtrl,
};
