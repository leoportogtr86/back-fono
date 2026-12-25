import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';
import { ICreateFonoaudiologoData } from '../interfaces';
import { PublicFonoaudiologo, publicFonoSelect, signAuthToken, toPublicFono, verifyAuthToken } from '../security/auth';

const prisma = new PrismaClient();

export const register = async (
  data: ICreateFonoaudiologoData,
): Promise<PublicFonoaudiologo> => {
  const saltRounds = 10; // Número de rounds para gerar o salt
  const hashedPassword = await bcrypt.hash(data.senha, saltRounds);
  const user = await prisma.fonoaudiologo.create({
    data: {
      nome: data.nome,
      email: data.email,
      senha: hashedPassword,
    },
    select: publicFonoSelect,
  });
  return user;
};

export const login = async (
  email: string,
  senha: string,
): Promise<{ user: PublicFonoaudiologo; token: string }> => {
  const user = await prisma.fonoaudiologo.findUnique({ where: { email } });
  if (!user || !(await bcrypt.compare(senha, user.senha))) {
    throw new Error('Invalid credentials');
  }
  const token = signAuthToken(user);
  return { user: toPublicFono(user), token };
};

export const verifyToken = (token: string) => {
  try {
    return verifyAuthToken(token);
  } catch {
    throw new Error('Invalid token');
  }
};
