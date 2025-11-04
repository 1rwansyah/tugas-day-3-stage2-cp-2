import { Request, Response } from "express";
import { prisma } from "../connection/client";

export const getPosts = async (req: Request, res: Response) => {
  const posts = await prisma.post.findMany({ include: { author: true } });
  res.json(posts);
};

// ID
export const getPostById = async (req: Request, res: Response) => {
  const { id } = req.params;
  const post = await prisma.post.findUnique({ where: { id: Number(id) }, include: { author: true } });
  res.json(post);
};

// untuk Create 
export const createPost = async (req: Request, res: Response) => {
  const { title, content, authorId } = req.body;
  const post = await prisma.post.create({ data: { title, content, authorId } });
  res.json(post);
};

// Update
export const updatePost = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { title, content } = req.body;
  const post = await prisma.post.update({ where: { id: Number(id) }, data: { title, content } });
  res.json(post);
};

// Delete 
export const deletePost = async (req: Request, res: Response) => {
  const { id } = req.params;
  await prisma.post.delete({ where: { id: Number(id) } });
  res.json({ message: "Post deleted successfully" });
};
