const mongoose = require('mongoose');

const TiqueteraSchema = new mongoose.Schema({
    nroTiquetera: { 
        type: String, 
        required: true, 
        unique: true 
    },
    cliente: { 
        type: String, 
        required: true 
    },
    saldo: { 
        type: Number, 
        default: 0 
    },
    totalTransacciones: { 
        type: Number, 
        default: 0 
    },
    observaciones: { 
        type: String, 
        default: "" 
    }
}, { timestamps: true });

module.exports = mongoose.model('Tiquetera', TiqueteraSchema);
