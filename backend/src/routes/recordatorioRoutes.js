const express = require('express');
const router = express.Router();
const recordatorioController = require('../controllers/recordatorioController');

router.get('/recordatorios', recordatorioController.getRecordatorios);

router.post('/recordatorios', recordatorioController.createRecordatorio);

router.put('/recordatorios/:id', recordatorioController.updateRecordatorio);

router.delete('/recordatorios/:id', recordatorioController.deleteRecordatorio);

router.get('/recordatorios/usuario/:id', recordatorioController.getRecordatoriosPorUsuario);

module.exports = router;