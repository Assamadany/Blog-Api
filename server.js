const express = require("express");
const dotenv = require("dotenv");
// const userRoute = require("./model/Routes/User/userRoutes");
const isAdmin = require("./middlewares/isAdmin");
const postRoutes = require("./Routes/Post/postRoutes");
const userRoutes = require("./Routes/User/userRoutes");
const categoryRoutes = require("./Routes/Category/categoryRoutes");
const commentRoutes = require("./Routes/Comment/commentRoutes");
// const postRouter = require("./model/Routes/Post/postRoutes");
dotenv.config();
const app = express();
require("./config/dbConnect");

// middleware
app.use(express.json());
// app.use(isAdmin);
// user routes
app.use("/api/v1/users", userRoutes);
// post routes
app.use("/api/v1/posts", postRoutes);
// category routes
app.use("/api/v1/categories", categoryRoutes);
// comment routes
app.use("/api/v1/comment", commentRoutes);
//update/api/v1/users/update/:id
app.put("/api/v1/users/update/:id", async (req, res) => {
  try {
    res.json({
      status: "Success",
      data: "User delete route",
    });
  } catch (error) {
    res.json(error.message);
  }
});
// delete/api/v1/users/delete/:id
app.delete("/api/v1/users/delete/:id", async (req, res) => {
  try {
    res.json({
      status: "Success",
      data: "User delete route",
    });
  } catch (error) {
    res.json(error.message);
  }
});
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
