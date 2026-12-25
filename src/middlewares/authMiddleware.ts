import { Response, NextFunction } from 'express';
import { verifyToken } from '../services/authService';
import { AuthenticatedRequest } from '../interfaces';
import { isOwnAccount } from '../security/auth';

export const verifyTokenHandler = (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction,
) => {
  const token = /^Bearer ([^\s]+)$/.exec(req.headers.authorization ?? '')?.[1];
  if (!token) {
    return res.status(401).json({ error: 'Token not provided' });
  }
  try {
    const decoded = verifyToken(token);
    req.user = decoded; // Adiciona as informações do usuário logado ao objeto req
    next();
  } catch (error) {
    // @ts-ignore
    res.status(401).json({ error: error.message });
  }
};

export const requireOwnFonoaudiologo = (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction,
) => {
  if (!isOwnAccount(req.user, req.params.id)) {
    return res.status(404).json({ error: 'Conta não encontrada' });
  }
  next();
};
