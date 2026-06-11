const Post = require("../model/Post/Post");
const User = require("../model/User/User");

const createPostCtrl = async (req, res) => {
  console.log(req.file);
  
  const { title, description, category, photo } = req.body;
  try {
    // find the user
    const author = await User.findById(req.userAuth);
    if (author.isBlocked) {
      res.json({
        status: "error",
        message: "Access denied, you are blocked",
      });
    }
    //create post
    const postCreated = await Post.create({
      title,
      description,
      category,
      user: author._id,
      photo: req?.file?.path,
    });

    //push the post into the user post array
    author.posts.push(postCreated);
    //save the user
    await author.save();
    res.json({
      status: "success",
      data: postCreated,
    });
  } catch (error) {
    res.json(error.message);
  }
};

//get single post
const getSinglePostCtrl = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    // console.log(post);
    res.json({
      status: "success",
      data: post,
    });
  } catch (error) {
    res.json(error.message);
  }
};


//get all posts
const getAllPostsCtrl = async (req, res) => {
  try {
    const posts = await Post.find()
      .populate("user")
      .populate("category", "title");
    // check if user is blocked by owner
    const filteredPosts = posts.filter((post) => {
      // find the blocked user post
      const blockedUser = post.user.blocked;
      const isBlocked = blockedUser.includes(req.userAuth);
      // console.log(blockedUser, "This is blocked user");
      // console.log(isBlocked, "isBlocked");
      return isBlocked ? null : post;
    });
    res.json({
      status: "success",
      data: filteredPosts,
    });
  } catch (error) {
    res.json(error.message);
  }
};

// likes

const toggleLikesCtrl = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    // check if the user has already liked the post
    const isLiked = post.likes.includes(req.userAuth);
    if (isLiked) {
      // remove the user from the likes array
      post.likes = post.likes.filter(
        (like) => like.toString() !== req.userAuth.toString(),
      );
      await post.save();
    } else {
      // add the user to the likes array
      post.likes.push(req.userAuth);
      //save
      await post.save();
    }
    res.json({
      status: "success",
      data: post,
    });
  } catch (error) {
    res.json(error.message);
  }
};

//disikes

const toggleDislikesCtrl = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    // check if the user has already liked the post
    const disLiked = post.dislikes.includes(req.userAuth);
    if (disLiked) {
      // remove the user from the likes array
      post.dislikes = post.dislikes.filter(
        (dislike) => dislike.toString() !== req.userAuth.toString(),
      );
      await post.save();
    } else {
      // add the user to the likes array
      post.dislikes.push(req.userAuth);
      //save
      await post.save();
    }

    res.json({
      message: "dislikes",
      data: post,
    });
  } catch (error) {
    res.json(error.message);
  }
};
const numberOfViewsCtrl = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    // check if the user has already liked the post
    const isViewed = post.numViews.includes(req.userAuth);
    if (isViewed) {
      res.json({
        status: "success",
        data: post,
      });
    } else {
      //push user id that view post into numOfViews array
      post.numViews.push(req.userAuth);
      await post.save();
      res.json({
        message: "numbers of views",
        data: post,
      });
    }
  } catch (error) {
    res.json(error.message);
  }
};

//update post
const updatePostCtrl = async (req, res) => {
  const { title, description, category } = req.body;
  try {
    const postToUpdate = await Post.findById(req.params.id);
    if(postToUpdate.user.toString() !== req.userAuth.toString()) {
      res.json({
        status: "error",
        message: "Access denied, you are not the owner of this post",
      });
    } else {
      const postUpdated = await Post.findByIdAndUpdate(
        req.params.id,
        {
          title,
          description,
          category,
        },
        { new: true }
      );
      res.json({
        status: "success",
        data: postUpdated,
      });
    }
  } catch (error) {
    res.json(error.message);
  }
};



//delete post
const deletePostCtrl = async (req, res) => {
  try {
    const postToDelete = await Post.findById(req.params.id);
    if(postToDelete.user.toString() !== req.userAuth.toString()) {
      res.json({
        status: "error",
        message: "Access denied, you are not the owner of this post",
      });
    } else {
      await Post.findByIdAndDelete(req.params.id);
      res.json({
        status: "success",
        message: "post deleted successfully",
      });
    }
  } catch (error) {
    res.json(error.message);
  }
};

module.exports = {
  createPostCtrl,
  getSinglePostCtrl,
  getAllPostsCtrl,
  updatePostCtrl,
  toggleLikesCtrl,
  toggleDislikesCtrl,
  numberOfViewsCtrl,
  deletePostCtrl,
};
