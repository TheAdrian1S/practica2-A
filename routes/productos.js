import { Router } from 'express';
import { crearProducto, listarProductos, actualizarProducto, eliminarProducto } from '../controllers/productosController.js';

const router = Router();

router.get('/', listarProductos);
router.post('/', crearProducto);
router.put('/:id', actualizarProducto);
router.delete('/:id', eliminarProducto);

export default router;
