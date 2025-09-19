const repo = require('../repositories/tiqueteraRepository');

const createTiquetera = async (data) => repo.create(data);
const listTiqueteras = async () => repo.findAll();
const getTiquetera = async (id) => repo.findById(id);
const updateTiquetera = async (id, fields) => repo.updateAndIncrement(id, fields);
const deleteTiquetera = async (id) => repo.remove(id);

module.exports = {
    createTiquetera,
    listTiqueteras,
    getTiquetera,
    updateTiquetera,
    deleteTiquetera
};
