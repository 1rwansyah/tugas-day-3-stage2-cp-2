import { Request, Response } from "express";
import { prisma } from "../connection/client";

// GET /posts?category=Tech
export const getPosts = async (req: Request, res: Response) => {
  const { category } = req.query;
  const posts = await prisma.post.findMany({
    where: category ? { category: String(category) } : {},
    include: { author: true },
  });
  res.json(posts);
};

// GET /posts/:id
export const getPostById = async (req: Request, res: Response) => {
  const { id } = req.params;
  const post = await prisma.post.findUnique({
    where: { id: Number(id) },
    include: { author: true },
  });
  res.json(post);
};

// POST /posts
export const createPost = async (req: Request, res: Response) => {
  const { title, content, authorId, category } = req.body;
  const post = await prisma.post.create({
    data: { title, content, authorId, category },
  });
  res.json(post);
};

// PUT /posts/:id
export const updatePost = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { title, content, category } = req.body;
  const post = await prisma.post.update({
    where: { id: Number(id) },
    data: { title, content, category },
  });
  res.json(post);
};

// DELETE /posts/:id
export const deletePost = async (req: Request, res: Response) => {
  const { id } = req.params;
  await prisma.post.delete({ where: { id: Number(id) } });
  res.json({ message: "Post deleted successfully" });
};

// GET /posts/:id/comments?page=1&limit=5
export const getCommentsByPost = async (req: Request, res: Response) => {
  const { id } = req.params;
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 5;
  const skip = (page - 1) * limit;

  const comments = await prisma.comment.findMany({
    where: { postId: Number(id) },
    skip,
    take: limit,
  });

  const total = await prisma.comment.count({ where: { postId: Number(id) } });

  res.json({ page, limit, total, comments });
};

// GET /posts/comments-summary?minComments=2&page=1&limit=10
export const getCommentsSummary = async (req: Request, res: Response) => {
  const minComments = Number(req.query.minComments) || 0;
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 10;
  const skip = (page - 1) * limit;

  const summary = await prisma.post.findMany({
    include: {
      _count: { select: { comments: true } },
      author: true,
    },
    skip,
    take: limit,
    where: {
      comments: { some: {} },
    },
  });

  const filtered = summary.filter((p) => p._count.comments >= minComments);

  res.json({ page, limit, total: filtered.length, summary: filtered });
};
