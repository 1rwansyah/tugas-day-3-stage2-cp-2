import { Request, Response } from 'express'; 
import { posts } from '../models/post-model';

export const getposts = (req: Request, res: Response) => {
  res.json(posts);
};
