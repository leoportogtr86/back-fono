import jwt from 'jsonwebtoken';
import { IFonoaudiologo } from '../interfaces';

export type AuthenticatedUser = Pick<IFonoaudiologo, 'id' | 'email'>;
export type PublicFonoaudiologo = Omit<IFonoaudiologo, 'senha'>;

export function requireJwtSecret(): string {
  const secret = process.env.JWT_SECRET;
  if (!secret || Buffer.byteLength(secret, 'utf8') < 32) {
    throw new Error('Defina JWT_SECRET com pelo menos 32 bytes aleatórios antes de iniciar a API.');
  }
  return secret;
}

export function signAuthToken(user: AuthenticatedUser): string {
  return jwt.sign({ id: user.id, email: user.email }, requireJwtSecret(), {
    algorithm: 'HS256',
    expiresIn: '1h',
  });
}

export function verifyAuthToken(token: string): AuthenticatedUser {
  const decoded = jwt.verify(token, requireJwtSecret(), { algorithms: ['HS256'] });
  if (typeof decoded !== 'object' || !Number.isSafeInteger(decoded.id) ||
      decoded.id <= 0 || typeof decoded.email !== 'string' || !decoded.email) {
    throw new Error('Invalid token');
  }
  return { id: decoded.id, email: decoded.email };
}

export const publicFonoSelect = {
  id: true,
  nome: true,
  email: true,
  data_criacao: true,
} as const;

export function toPublicFono(user: IFonoaudiologo): PublicFonoaudiologo {
  return { id: user.id, nome: user.nome, email: user.email, data_criacao: user.data_criacao };
}

export function isOwnAccount(user: AuthenticatedUser | undefined, rawId: string): boolean {
  return !!user && /^\d+$/.test(rawId) && Number.isSafeInteger(Number(rawId)) &&
    Number(rawId) === user.id;
}
