const mongoose = require("mongoose");
// create Schema
const postSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Post title is required"],
    },
    description: {
      type: String,
      required: [true, "Post description is required"],
    },
    category: {
      type: mongoose.Schema.Types.ObjectId,
      required: [true, "Post category is required"],
    },
    numViews: [
      {
        type: mongoose.Schema.Types.ObjectId,
        // required: [true, "Post views is required"],
      },
    ],
    likes: [
      {
        type: mongoose.Schema.Types.ObjectId,
        // ref: "User",
      },
    ],
    dislikes: [
      {
        type: mongoose.Schema.Types.ObjectId,
        // required: "User",
      },
    ],
    user: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: "User",
    },
    photo: {
      type: String,
      // required: [true, "Post photo is required"],
    },
  },
  { timestamps: true, toJSON: { virtuals: true } },
);
// create virtual field for comments
postSchema.virtual("viewsCount").get(function () {
  const post = this;
  // console.log(post);
  return post.numViews.length;
});
//likes count
postSchema.virtual("likesCount").get(function () {
  const post = this;
  return post.likes.length;
});
//dislikes count
postSchema.virtual("dislikesCount").get(function () {
  const post = this;
  return post.dislikes.length;
});
//calculate the likes percentage
postSchema.virtual("likesPercentage").get(function () {
  const post = this;
  const total = post.likes.length + post.dislikes.length;
  const percentage = (post.likes.length / total) * 100;
  return `${percentage}%`;
});

// calculate the dislikes percentage
postSchema.virtual("dislikesPercentage").get(function () {
  const post = this;
  const total = post.likes.length + post.dislikes.length;
  const percentage = (post.dislikes.length / total) * 100;
  return `${percentage}%`;
});
//if days is lss than 0 return today, if days is equal 1 return yesterday,else rurn days ago
postSchema.virtual("daysAgo").get(function () {
  const post = this;
  const date = new Date(post.createdAt);
  const daysAgo = Math.floor((Date.now() - date) / 86400000);
  console.log(daysAgo, "days ago");
  return daysAgo < 0
    ? "Today"
    : daysAgo === 1
      ? "Yesterday"
      : `${daysAgo} days ago`;
});
// compile the post model
const Post = mongoose.model("Post", postSchema);
// export the model
module.exports = Post;
