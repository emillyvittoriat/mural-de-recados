import { Router } from 'express';
import { RecadoController } from '../controllers/RecadoController';

const router = Router();
const controller = new RecadoController();

// POST /recados - Cria um novo recado
router.post('/', controller.criar);

// GET /recados - Lista os recados (com suporte a paginação)
router.get('/', controller.listar);

// DELETE /recados/:id - Remove um recado
router.delete('/:id', controller.excluir);

export default router;
