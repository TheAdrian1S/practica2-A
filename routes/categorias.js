import { Router } from 'express';
import { 
  crearCategoria, 
  listarCategorias, 
  actualizarCategoria, 
  eliminarCategoria 
} from '../controllers/categoriasController.js';

const router = Router();

router.get('/', listarCategorias);
router.post('/', crearCategoria);
router.put('/:id', actualizarCategoria);
router.delete('/:id', eliminarCategoria);

export default router;
