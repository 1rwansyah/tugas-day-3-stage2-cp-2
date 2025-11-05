import { Router } from "express";
import { createComment, getCommentsByPost, getAllComments } from "../controllers/comment-controller";

const router = Router();

// POST /comments
router.post("/", createComment);

// GET /comments/post/:postId
router.get("/post/:postId", getCommentsByPost);

// GET /comments
router.get("/", getAllComments);

export default router;
