const router = require('express').Router();
const ai = require('../controllers/ai.controller');

router.post('/chat', ai.chatWithGroq);

module.exports = router;