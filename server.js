import express from 'express';
import categoriasRoutes from './routes/categorias.js';
import productosRoutes from './routes/productos.js';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(express.json());

app.use('/categorias', categoriasRoutes);
app.use('/productos', productosRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor funcionando en http://localhost:${PORT}`);
});

