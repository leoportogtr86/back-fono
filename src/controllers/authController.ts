import { Request, Response } from 'express';
import { register, login } from '../services/authService';
import { ICreateFonoaudiologoData } from '../interfaces';

export const registerHandler = async (req: Request, res: Response) => {
  const { nome, email, senha }: ICreateFonoaudiologoData = req.body;
  try {
    const user = await register({ nome, email, senha });
    res.status(201).json(user);
  } catch (error) {
    res.status(400).json({ error: (error as Error).message });
  }
};

export const loginHandler = async (req: Request, res: Response) => {
  const { email, senha } = req.body;
  try {
    const { user, token } = await login(email, senha);
    res.json({ user, token });
  } catch (error) {
    res.status(401).json({ error: (error as Error).message });
  }
};

export { verifyTokenHandler } from '../middlewares/authMiddleware';
