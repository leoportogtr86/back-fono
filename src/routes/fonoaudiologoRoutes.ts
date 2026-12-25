import { Router } from 'express';
import {
  getAllFonoaudiologosHandler,
  getFonoaudiologoByIdHandler,
  createFonoaudiologoHandler,
  updateFonoaudiologoHandler,
  deleteFonoaudiologoHandler,
} from '../controllers/fonoaudiologoController';
import { validateFonoaudiologo } from '../middlewares/fonoaudiologoValidation';
import { handleValidation } from '../middlewares/handleValidation';
import { requireOwnFonoaudiologo, verifyTokenHandler } from '../middlewares/authMiddleware';

const fonoaudiologoRouter = Router();

fonoaudiologoRouter.get(
  '/fonoaudiologos',
  verifyTokenHandler,
  getAllFonoaudiologosHandler,
);
fonoaudiologoRouter.get(
  '/fonoaudiologos/:id',
  verifyTokenHandler,
  requireOwnFonoaudiologo,
  getFonoaudiologoByIdHandler,
);
fonoaudiologoRouter.post(
  '/fonoaudiologos',
  validateFonoaudiologo,
  handleValidation,
  verifyTokenHandler,
  createFonoaudiologoHandler,
);
fonoaudiologoRouter.put(
  '/fonoaudiologos/:id',
  validateFonoaudiologo,
  handleValidation,
  verifyTokenHandler,
  requireOwnFonoaudiologo,
  updateFonoaudiologoHandler,
);
fonoaudiologoRouter.delete(
  '/fonoaudiologos/:id',
  verifyTokenHandler,
  requireOwnFonoaudiologo,
  deleteFonoaudiologoHandler,
);

export default fonoaudiologoRouter;
