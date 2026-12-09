const express = require('express');
const controller = require('../controllers/orchestrator.controller');

const router = express.Router();

// Comprobar el estado del microservicio
router.get('/health', controller.health);

// Ejecutar el flujo completo: adquisición y predicción
router.post('/executions', controller.executions);

module.exports = router;