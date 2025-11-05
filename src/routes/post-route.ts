import { Router } from "express";
import {
  getPosts,
  getPostById,
  createPost,
  updatePost,
  deletePost,
  getCommentsByPost,
  getCommentsSummary,
} from "../controllers/post-controller";

const router = Router();

router.get("/", getPosts);
router.post("/", createPost);
router.put("/:id", updatePost);
router.delete("/:id", deletePost);

// Endpoint baru (letakkan lebih spesifik dulu)
router.get("/comments-summary", getCommentsSummary);
router.get("/:id/comments", getCommentsByPost);
router.get("/:id", getPostById);

export default router;
