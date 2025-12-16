export function crudController(Model) {
  return {
    getAll: async (req, res) => {
      const items = await Model.findAll();
      res.json(items);
    },

    getById: async (req, res) => {
      const item = await Model.findByPk(req.params.id);
      if (!item) {
        return res.status(404).json({ error: "Registro no encontrado" });
      }
      res.json(item);
    },

    create: async (req, res) => {
      const item = await Model.create(req.body);
      res.status(201).json(item);
    },

    update: async (req, res) => {
      const item = await Model.findByPk(req.params.id);
      if (!item) {
        return res.status(404).json({ error: "Registro no encontrado" });
      }
      await item.update(req.body);
      res.json(item);
    },

    delete: async (req, res) => {
      const item = await Model.findByPk(req.params.id);
      if (!item) {
        return res.status(404).json({ error: "Registro no encontrado" });
      }
      await item.destroy();
      res.json({ message: "Eliminado correctamente" });
    },
  };
}
