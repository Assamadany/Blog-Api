const mongoose = require("mongoose");
const Post = require("../Post/Post");
const { type } = require("node:os");

// create Schema
const userShema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      required: [true, "First name is required"],
    },
    lastName: {
      type: String,
      required: [true, "Last name is required"],
    },
    email: {
      type: String,
      required: [true, "Email is required"],
    },
    password: {
      type: String,
      required: [true, "Password is required"],
    },
    profilePhoto: {
      type: String,
    },
    isBlocked: {
      type: Boolean,
      default: false,
    },
    isAdmin: {
      type: Boolean,
      default: false,
    },
    role: {
      type: Boolean,
      enum: ["Admin", "Guest", "Editor"],
    },
    viewers: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
    ],
    blocked: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
    ],
    followers: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
    ],
    following: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
    ],
    active: {
      type: Boolean,
      default: true,
    },
    posts: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Post",
      },
    ],
    plan: {
      type: String,
      enum: ["Free", "Premium", "pro"],
      default: "Free",
    },
    userAwards: {
      type: String,
      enum: ["Gold", "Silver", "Bronze"],
      default: "Bronze",
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
  },
);
//hooks
//pre - before document is saved to the database
userShema.pre("findOne", async function () {
  // find the user by id
  const userId = this._conditions._id;
  //find posts
  const posts = await Post.find({ user: userId });
  // get last post
  const lastPost = posts[posts.length - 1];
  //get the date of the last post
  const lastPostDate = lastPost?.createdAt;
  // convert last post date to string
  const lastPostDateString = lastPostDate?.toDateString();
  console.log("This last post date" + lastPostDateString);
  //Add lastPostDat to the firld of Schema using virtual
  userShema.virtual("lastPostDate").get(function () {
    return lastPostDateString;
  });

  // check if the user has posted in the last 30 days
  const currentDate = new Date();
  const diff = currentDate - lastPostDate;
  const diffInDays = diff / (1000 * 3600 * 24);
  // userShema.virtual("isUserActive").get(function () {
  if (diffInDays > 30) {
    userShema.virtual("Inactive").get(function () {
      return true;
    });
    //find the user by id and update the active field to true
    await User.findByIdAndUpdate(
      userId,
      {
        isBlocked: true,
      },
      {
        new: true,
      },
    );
  } else {
    userShema.virtual("Inactive").get(function () {
      return false;
    });
    await User.findByIdAndUpdate(
      userId,
      {
        isBlocked: false,
      },
      {
        new: true,
      },
    );
  }
  //add days a user is active to scheme
  const daysActive = Math.floor(diffInDays);
  userShema.virtual("daysActive").get(function () {
    if (daysActive === 0) {
      return "Today";
    }
    if (daysActive === 1) {
      return "Yesterday";
    }
    if (daysActive > 1) {
      return `${daysActive} days ago`;
    }
    console.log(diffInDays);
  });

  // check if thee user posts is more than  10 or less than 10 updat user award.
  const numberOfPosts = posts.length;
  if (numberOfPosts > 10) {
    await User.findByIdAndUpdate(
      userId,
      {
        userAwards: "Bronze",
      },
      {
        new: true,
      },
    );
  }
  if (numberOfPosts > 10) {
    await User.findByIdAndUpdate(
      userId,
      {
        userAwards: "Silver",
      },
      {
        new: true,
      },
    );
  }
  if (numberOfPosts > 20) {
    await User.findByIdAndUpdate(
      userId,
      {
        userAwards: "Gold",
      },
      {
        new: true,
      },
    );
  }
  //post- after document is saved to the database
  userShema.post("save", function () {
    console.log("Post hook is running");
  });
  //virtual
  //get full name
  userShema.virtual("fullName").get(function () {
    return `${this.firstName} ${this.lastName}`;
  });
  //get initials
  userShema.virtual("initials").get(function () {
    return `${this.firstName[0]}${this.lastName[0]}`;
  });
  //GET post count
  userShema.virtual("postCount").get(function () {
    return this.posts.length;
  });
  //get following count
  userShema.virtual("followingCount").get(function () {
    return this.following.length;
  });
  //get followers count
  userShema.virtual("followersCount").get(function () {
    return this.followers.length;
  });
  //get viewers count
  userShema.virtual("viewersCount").get(function () {
    return this.viewers.length;
  });
  //blocked count
  userShema.virtual("blockedCount").get(function () {
    return this.blocked.length;
  });
});
// compile the user model
const User = mongoose.model("User", userShema);

// export the model
module.exports = User;
