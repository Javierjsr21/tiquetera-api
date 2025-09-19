const TiqueteraModel = require('../models/tiqueteraModel');

const toEntity = (doc) => {
    if (!doc) return null;
    return {
    id: doc._id.toString(),
    nroTiquetera: doc.nroTiquetera,
    cliente: doc.cliente,
    saldo: doc.saldo,
    totalTransacciones: doc.totalTransacciones,
    observaciones: doc.observaciones
    };
};

const create = async (data) => {
    const doc = await TiqueteraModel.create(data);
    return toEntity(doc);
};

const findAll = async () => {
    const docs = await TiqueteraModel.find().lean();
    return docs.map(toEntity);
};

const findById = async (id) => {
    const doc = await TiqueteraModel.findById(id);
    return toEntity(doc);
};

const updateAndIncrement = async (id, updateFields) => {
    const update = {
    $set: updateFields,
    $inc: { totalTransacciones: 1 }
    };
    const doc = await TiqueteraModel.findByIdAndUpdate(id, update, { new: true });
    return toEntity(doc);
};

const remove = async (id) => {
    return TiqueteraModel.findByIdAndDelete(id);
};

module.exports = { create, findAll, findById, updateAndIncrement, remove };
