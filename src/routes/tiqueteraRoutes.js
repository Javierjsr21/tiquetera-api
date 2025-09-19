const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/tiqueteraController');

router.get('/', ctrl.list);
router.get('/:id', ctrl.getById);
router.post('/', ctrl.create);
router.put('/:id', ctrl.update);     // PUT incrementa totalTransacciones
router.delete('/:id', ctrl.remove);

module.exports = router;
