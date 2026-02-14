const express = require('express');
const router = express.Router();
const vaitroController = require('../controllers/vaitro.controller');

router.get('/', vaitroController.getAllRoles);
router.post('/', vaitroController.createRole);
router.put('/:id', vaitroController.updateRole);
router.delete('/:id', vaitroController.deleteRole);

module.exports = router;
