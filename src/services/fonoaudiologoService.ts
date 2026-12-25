import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';
import { publicFonoSelect } from '../security/auth';

const prisma = new PrismaClient();

export const getAllFonoaudiologos = async (id: number) => {
  return await prisma.fonoaudiologo.findMany({ where: { id }, select: publicFonoSelect });
};

export const getFonoaudiologoById = async (id: number) => {
  return await prisma.fonoaudiologo.findUnique({ where: { id }, select: publicFonoSelect });
};

export const createFonoaudiologo = async (data: {
  nome: string;
  email: string;
  senha: string;
}) => {
  return await prisma.fonoaudiologo.create({
    data: { nome: data.nome, email: data.email, senha: await bcrypt.hash(data.senha, 10) },
    select: publicFonoSelect,
  });
};

export const updateFonoaudiologo = async (
  id: number,
  data: { nome?: string; email?: string; senha?: string },
) => {
  return await prisma.fonoaudiologo.update({
    where: { id },
    data: {
      nome: data.nome,
      email: data.email,
      senha: data.senha === undefined ? undefined : await bcrypt.hash(data.senha, 10),
    },
    select: publicFonoSelect,
  });
};

export const deleteFonoaudiologo = async (id: number) => {
  return await prisma.fonoaudiologo.delete({ where: { id }, select: publicFonoSelect });
};
