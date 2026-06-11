// const user = require("../model/Routes/User/User");
const User = require("../model/User/User");
const bcrypt = require("bcryptjs");
const generateToken = require("../utiles/generateToken");
const getTokenFromHeaders = require("../utiles/getTokenFromHeaders");
const Post = require("../model/Post/Post");
const Category = require("../model/Category/category");
const Comment = require("../model/Comment/Comment");
const userRegisterCtrl = async (req, res) => {
  console.log(req.body);
  const { firstName, lastName, email, password } = req.body;
  try {
    //check if email exists
    const emailExists = await User.findOne({ email });
    //find one returns a single document that matches the query criteria.
    if (emailExists) {
      console.log("email already exists");
      return res.json({
        status: "Failed",
        message: "Email already exists",
      });
    }
    //hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    //create user
    const newUser = await User.create({
      firstName,
      lastName,
      email,
      password: hashedPassword,
    });

    console.log(newUser, "new user is created");
    res.json({
      status: "Success",
      data: newUser,
      //newUser is the created user object
    });
  } catch (error) {
    res.json(error.message);
  }
};

// user login controller
const userLoginCtrl = async (req, res) => {
  const { email, password } = req.body;
  try {
    const userFound = await User.findOne({ email });
    //Find one means it will return a single document that matches the query criteria.
    if (!userFound) {
      return res.json({
        status: "Failed",
        message: "user not found",
      });
    }
    const isPasswordMatched = await bcrypt.compare(
      password,
      userFound.password,
      //this means compare the plain password with the hashed password
    );
    if (!isPasswordMatched) {
      return res.json({
        status: "Failed",
        message: "Invalid email or password",
      });
    }
    res.json({
      status: "Success",
      data: {
        firstName: userFound.firstName,
        lastName: userFound.lastName,
        email: userFound.email,
        token: generateToken(userFound._id),
        // token: generateToken(userFound._id) means generate a token for the user with the user id
      },
    });
  } catch (error) {
    res.json(error.message);
  }
};

//

// get profile viewrs controller

const profileViewersCtrl = async (req, res) => {
  try {
    //find the original user
    const user = await User.findById(req.params.id);
    //find user who views the original user's profile
    const userWhoViewedProfile = await User.findById(req.userAuth);
    //check if original and userWhoViewed Profile exist
    if (user && userWhoViewedProfile) {
      //check if userWhoViewedProfile is already in original users viewers array
      const isAlreadyViewed = user.viewers.find(
        (viewer) => viewer.toString() === userWhoViewedProfile._id.toString(),
      );
      if (isAlreadyViewed) {
        return res.json({
          status: "Success",
          message: "You have already viewed this profile",
        });
      } else {
        //push userWhoViewedProfile to original user's viewers array
        user.viewers.push(userWhoViewedProfile._id);
        //save
        await user.save();
        res.json({
          status: "Success",
          message: "Profile view successfully",
        });
      }
    }
  } catch (error) {
    res.json(error.message);
  }
};

// get all users controller
const fetchAllUsersCtrl = async (req, res) => {
  try {
    const users = await User.find();
    //Find one means it will return a single document that matches the query criteria.
    if (!users) {
      return res.json({
        status: "Failed",
        message: "user not found",
      });
    }
    res.json({
      status: "Success",
      data: users,
    });
  } catch (error) {
    res.json(error.message);
  }
};
//followers
const followingUsersCtrl = async (req, res) => {
  try {
    //find the user to follower
    const userToFollow = await User.findById(req.params.id);
    //console.log(userToFollow, "user to follow");
    //find user who followed
    const userWhoFollowed = await User.findById(req.userAuth);
    // console.log(userWhoFollowed, "user who followed");
    //check if userToFollow and userWhoFollowed exist
    if (userToFollow && userWhoFollowed) {
      //check if userWhoFollowed is already in userToFollow followers array
      const isAlreadyFollowing = userToFollow.followers.find(
        (following) => following.toString() === userWhoFollowed._id.toString(),
      );
      if (isAlreadyFollowing) {
        return res.json({
          status: "Success",
          message: "You are already following this user",
        });
      } else {
        //push userWhoFollowed to userToFollow followers array
        userToFollow.followers.push(userWhoFollowed._id);
        // push userToFollow to userWhoFollowed following array
        userWhoFollowed.following.push(userToFollow._id);
        //save
        await userToFollow.save();
        await userWhoFollowed.save();
        res.json({
          status: "Success",
          message: `You are now following`,
        });
      }
    }
  } catch (error) {
    res.json(error.message);
  }
};
//Unfollow users
const unfollowCtrl = async (req, res) => {
  try {
    //find the user to unfollow
    const userToUnfollow = await User.findById(req.params.id);
    //find user who wants to unfollow
    const userWhoUnfollowed = await User.findById(req.userAuth);
    //check if userToUnfollow and userWhoUnfollowed exist
    if (userToUnfollow && userWhoUnfollowed) {
      //check if userWhoUnfollowed is already in userToUnfollow followers array
      const isAlreadyFollowing = userToUnfollow.followers.find(
        (follower) => follower.toString() === userWhoUnfollowed._id.toString(),
      );
      if (!isAlreadyFollowing) {
        return res.json({
          status: "Success",
          message: "You are not following this user anymore",
        });
      } else {
        //remove userWhoUnfollowed from userToUnfollow followers array
        userToUnfollow.followers = userToUnfollow.followers.filter(
          (follower) =>
            follower.toString() !== userWhoUnfollowed._id.toString(),
        );
        //save user to unfollow
        await userToUnfollow.save();
        //remove userToUnfollow from userWhoUnfollowed following array
        userWhoUnfollowed.following = userWhoUnfollowed.following.filter(
          (following) => following.toString() !== userToUnfollow._id.toString(),
        );
        //save user who unfollowed
        await userWhoUnfollowed.save();
        res.json({
          status: "Success",
          message: `You have unfollowed ${userToUnfollow.firstName} successfully`,
        });
      }
    }
  } catch (error) {
    res.json(error.message);
  }
};
//block users controller
const blockUserCtrl = async (req, res) => {
  try {
    //find the user to be block
    const userToBlock = await User.findById(req.params.id);
    // find user who wants to block
    const userWhoBlocked = await User.findById(req.userAuth);
    //check if userToBeBlock and userWhoBlocked exist
    if (userToBlock && userWhoBlocked) {
      const isUserAlreadyBlocked = userWhoBlocked.blocked.find(
        (blocked) => blocked.toString() === userToBlock._id.toString(),
      );
      if (isUserAlreadyBlocked) {
        res.json({
          message: "User is already blocked",
        });
      } else {
        //push userToBlock to userWhoBlocked isBlocked array
        userWhoBlocked.blocked.push(userToBlock._id);
        //save
        await userWhoBlocked.save();
        res.json({
          status: "Success",
          data: `You have successfully blocked`,
        });
      }
    }
  } catch (error) {
    res.json(error.message);
  }
};
// Unblock users
const unblockCtrl = async (req, res) => {
  try {
    //find the user to be unblocked
    const userToBeUnblock = await User.findById(req.params.id);
    //find user who wants to unblock
    const userWhoUnblocked = await User.findById(req.userAuth);
    //check if userToUnblock and userWhoUnblocked exist
    if (userToBeUnblock && userWhoUnblocked) {
      const isUserAlreadyBlocked = userWhoUnblocked.blocked.find(
        (blocked) => blocked.toString() === userToBeUnblock._id.toString(),
      );
      if (!isUserAlreadyBlocked) {
        return res.status(401).json({
          status: "Failed",
          message: "User is not blocked",
        });
      } else {
        //remove userToBeUnblock from userWhoUnblocked blocked array
        userWhoUnblocked.blocked = userWhoUnblocked.blocked.filter(
          (blocked) => blocked.toString() !== userToBeUnblock._id.toString(),
        );
        //save userWhoUnblocked
        await userWhoUnblocked.save();
        res.json({
          status: "Success",
          message: `You have unblocked successfully`,
        });
      }
    }
  } catch (error) {
    res.json(error.message);
  }
};
// Admin-blocked
const adminBlockUserCtrl = async (req, res) => {
  try {
    //find the user to be block
    const userToBeBlocked = await User.findById(req.params.id);
    //check if userToBeBlocked exist
    if (!userToBeBlocked) {
      return res.json({
        status: "Failed",
        message: "User not found",
      });
    } else {
      //change isblock to true
      userToBeBlocked.isBlocked = true;
      //save
      await userToBeBlocked.save();
      res.json({
        status: "Success",
        message: `You have successfully blocked ${userToBeBlocked.firstName}`,
      });
    }
  } catch (error) {
    res.json(error.message);
  }
};
// Admin-unblock
const adminUnBlockUserCtrl = async (req, res) => {
  try {
    //find the user to be block
    const userToBeUnblocked = await User.findById(req.params.id);
    //check if userToBeUnblocked exist
    if (!userToBeUnblocked) {
      return res.json({
        status: "Failed",
        message: "User not found",
      });
    } else {
      //change isblock to true
      userToBeUnblocked.isBlocked = false;
      //save
      await userToBeUnblocked.save();
      res.json({
        status: "Success",
        message: `you have unblocked successfully`,
      });
    }
  } catch (error) {
    res.json(error.message);
  }
};

// profile photo upload controller

const profileUploadctrl = async (req, res) => {
  console.log(req.file, "profile photo");

  try {
    //check if user exists
    const userToUpdate = await User.findById(req.userAuth);
    if (!userToUpdate) {
      return res.json({
        status: "failed",
        message: "user not found",
      });
    }
    // check if user is blocked
    if (!userToUpdate) {
      return res.json({
        status: "failed",
        message: "Action not allowed, you are blocked",
      });
    }
    // check if file updating their profile photo
    if (req.file) {
      await User.findByIdAndUpdate(
        req.userAuth,
        {
          profilePhoto: req.file.path,
        },
        { new: true },
      );
    }
    res.json({
      status: "Success",
      data: "profile picture as been uploaded successfully",
    });
  } catch (error) {
    res.json(error.message);
  }
};
const getSingleUserCtrl = async (req, res) => {
  console.log(req.userAuth);

  // const { id } = req.params;
  // req.params is used to get the id from the url
  try {
    const token = getTokenFromHeaders(req);
    const user = await User.findById(req.userAuth).populate("posts");
    res.json({
      status: "Success",
      data: user,
    });
  } catch (error) {
    res.json(error.message);
  }
};

// update passwrd controler
const updatePasswordCtrl = async (req, res) => {
  const { Password } = req.body;
  try {
    if (password) {
      //hash password and salt the new password
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(password, salt);
      //update user password
      const updatedPassword = await User.findByIdAndUpdate(
        req.userAuth,
        {
          password: hashedPassword,
        },
        { new: true },
      );
      res.json({
        status: "Success",
        data: "password updated successfully",
        message: updatedPassword,
      });
    } else {
      res.json("please provide a new password");
    }
  } catch (error) {
    res.json(error.message);
  }
};

//delete User Account

const deleteUserAccountCtrl = async (req, res) => {
  console.log(req.userAuth);
  try {
    // find user to be delete
    const userToDelete = await User.findById(req.userAuth);
    if (!userToDelete) {
      res.json({
        date: "user not found",
      });
    }
    console.log(userToDelete, "delete");
    //n find user post ro be delect
    const postsToDelete = await Post.deleteMany({ user: req.userAuth });
    //find user category to be delect
    const categoryDelete = await Category.deleteMany({ user: req.userAuth });
    //find user comment to delete
    const commentDelete = await Comment.deleteMany({ user: req.useerAuth });

    // delete User Account
    await userToDelete.deleteOne();
    res.json({
      status: "Success",
      data: "deleted successfully",
    });
  } catch (error) {
    res.json(error.message);
  }
};
module.exports = {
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
};
