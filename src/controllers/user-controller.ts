import { Request, Response } from "express";
import { prisma } from "../connection/client";

export const getUsers = async (req: Request, res: Response) => {
  const users = await prisma.user.findMany({ include: { posts: true } });
  res.json(users);
};

// ID
export const getUserById = async (req: Request, res: Response) => {
  const { id } = req.params;
  const user = await prisma.user.findUnique({ where: { id: Number(id) }, include: { posts: true } });
  res.json(user);
};

// untuk Create user
export const createUser = async (req: Request, res: Response) => {
  const { name, email } = req.body;
  const user = await prisma.user.create({ data: { name, email } });
  res.json(user);
};

// untuk Update user 
export const updateUser = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { name, email } = req.body;
  const user = await prisma.user.update({ where: { id: Number(id) }, data: { name, email } });
  res.json(user);
};

// untuk Delete user 
export const deleteUser = async (req: Request, res: Response) => {
  const { id } = req.params;
  await prisma.user.delete({ where: { id: Number(id) } });
  res.json({ message: "User deleted successfully" });
};
