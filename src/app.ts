import express from "express";
import dotenv from "dotenv";
import userRoutes from "./routes/user-route";
import postRoutes from "./routes/post-route";
import commentRoutes from "./routes/comment-route";

dotenv.config();

const app = express();

const PORT = Number(process.env.PORT) || 3000;

app.use(express.json());

app.use("/api/v1/users", userRoutes);
app.use("/api/v1/posts", postRoutes);
app.use("/api/v1/comments", commentRoutes);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
