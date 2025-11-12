import db from '../db.js';

export const crearProducto = async (req, res) => {
  try {
    const { nombre, precio, categoria_id } = req.body;
    await db.query(
      'INSERT INTO productos (nombre, precio, categoria_id) VALUES (?, ?, ?)',
      [nombre, precio, categoria_id]
    );
    res.json({ message: "Producto creado con éxito" });
  } catch (error) {
    console.error("ERROR crearProducto:", error);
    res.status(500).json({ error: error.message });
  }
};

export const listarProductos = async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT productos.id, productos.nombre, productos.precio, categorias.nombre AS categoria
      FROM productos
      LEFT JOIN categorias ON productos.categoria_id = categorias.id
    `);
    res.json(rows);
  } catch (error) {
    console.error("ERROR listarProductos:", error);
    res.status(500).json({ error: error.message });
  }
};

export const actualizarProducto = async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre, precio, categoria_id } = req.body;

    await db.query(
      'UPDATE productos SET nombre = ?, precio = ?, categoria_id = ? WHERE id = ?',
      [nombre, precio, categoria_id, id]
    );

    res.json({ message: "Producto actualizado con éxito" });
  } catch (error) {
    console.error("ERROR actualizarProducto:", error);
    res.status(500).json({ error: error.message });
  }
};

export const eliminarProducto = async (req, res) => {
  try {
    const { id } = req.params;

    await db.query('DELETE FROM productos WHERE id = ?', [id]);

    res.json({ message: "Producto eliminado con éxito" });
  } catch (error) {
    console.error("ERROR eliminarProducto:", error);
    res.status(500).json({ error: error.message });
  }
};
