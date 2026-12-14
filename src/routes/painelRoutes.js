const express = require('express');
const painelController = require('../controllers/painelController');
const verificarToken = require('../middlewares/authMiddleware');
const permitirPerfis = require('../middlewares/perfilMiddleware');

const router = express.Router();

router.get('/painel', verificarToken, painelController.painel);

router.get(
    '/admin/usuarios',
    verificarToken,
    permitirPerfis('admin'),
    painelController.listarUsuarios
);

router.post(
    '/admin/usuarios',
    verificarToken,
    permitirPerfis('admin'),
    painelController.cadastrarUsuario
);

module.exports = router;
