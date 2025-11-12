import db from "../db.js";

export const crearCategoria = async (req, res) => {
  try {
    const { nombre, descripcion } = req.body;

    await db.query(
      "INSERT INTO categorias (nombre, descripcion) VALUES (?, ?)",
      [nombre, descripcion]
    );

    res.status(201).json({ message: "Categoría creada con éxito" });
  } catch (error) {
    console.error("❌ ERROR crearCategoria:", error);
    res.status(500).json({ error: error.message });
  }
};
export const listarCategorias = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM categorias');
    res.json(rows);
  } catch (error) {
    console.error("ERROR listarCategorias:", error);
    res.status(500).json({ error: error.message });
  }
};
export const actualizarCategoria = async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre, descripcion } = req.body;

    await db.query(
      'UPDATE categorias SET nombre = ?, descripcion = ? WHERE id = ?',
      [nombre, descripcion, id]
    );

    res.json({ message: "Categoría actualizada con éxito" });
  } catch (error) {
    console.error("ERROR actualizarCategoria:", error);
    res.status(500).json({ error: error.message });
  }
};
export const eliminarCategoria = async (req, res) => {
  try {
    const { id } = req.params;

    await db.query('DELETE FROM categorias WHERE id = ?', [id]);

    res.json({ message: "Categoría eliminada con éxito" });
  } catch (error) {
    console.error("ERROR eliminarCategoria:", error);
    res.status(500).json({ error: error.message });
  }
};


