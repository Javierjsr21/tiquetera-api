const usecases = require('../usecases/tiqueteraUsecases');

const create = async (req, res, next) => {
    try {
    const data = await usecases.createTiquetera(req.body);
    res.status(201).json(data);
    } catch (err) { next(err); }
};

const list = async (req, res, next) => {
    try {
    res.json(await usecases.listTiqueteras());
    } catch (err) { next(err); }
};

const getById = async (req, res, next) => {
    try {
    const data = await usecases.getTiquetera(req.params.id);
    if (!data) return res.status(404).json({ msg: 'No encontrado' });
    res.json(data);
    } catch (err) { next(err); }
};

const update = async (req, res, next) => {
    try {
    const data = await usecases.updateTiquetera(req.params.id, req.body);
    if (!data) return res.status(404).json({ msg: 'No encontrado' });
    res.json(data);
    } catch (err) { next(err); }
};

const remove = async (req, res, next) => {
    try {
    await usecases.deleteTiquetera(req.params.id);
    res.status(204).send();
    } catch (err) { next(err); }
};

module.exports = { create, list, getById, update, remove };
