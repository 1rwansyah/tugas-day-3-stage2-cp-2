import { Request, Response } from "express";
import { prisma } from "../connection/client";

// Tambah Comment
export const createComment = async (req: Request, res: Response) => {
  const { content, postId } = req.body;
  try {
    const comment = await prisma.comment.create({
      data: { content, postId },
    });
    res.json(comment);
  } catch (error) {
    res.status(400).json({ message: "Error creating comment", error });
  }
};

// Ambil Comment per Post
export const getCommentsByPost = async (req: Request, res: Response) => {
  const { postId } = req.params;
  try {
    const comments = await prisma.comment.findMany({
      where: { postId: Number(postId) },
    });
    res.json(comments);
  } catch (error) {
    res.status(400).json({ message: "Error fetching comments", error });
  }
};

// Ambil semua komentar
export const getAllComments = async (req: Request, res: Response) => {
  try {
    const comments = await prisma.comment.findMany();
    res.json(comments);
  } catch (error) {
    res.status(400).json({ message: "Error fetching all comments", error });
  }
};
