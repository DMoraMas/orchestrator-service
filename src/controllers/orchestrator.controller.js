const orchestratorService = require('../services/orchestrator.service');

function health(req, res) {

    res.status(200).json({
        status: 'ok',
        service: 'orchestrator-service'
    });
}

async function executions(req, res) {
    try {
        // Funcion que gestiona la llamada de acquisition y prediction, devolviendo el resultado que necesitamos
        const result = await orchestratorService.runExecution();

        res.status(200).json(result);

    } catch (error) {
        console.error(error);
        return res.status(502).json({
            message: error.message
        });
    }
}

module.exports = {
    health,
    executions
};