const express = require('express');
const router = express.Router();
const { registerEvent, generateQR, generateReceipt } = require('../controllers/registrationController');
const { auth, isParticipant } = require('../middleware/auth');

router.post('/register-event', auth, isParticipant, registerEvent);
router.post('/generate-qrcode', auth, isParticipant, generateQR);
router.get('/generate-receipt', auth, isParticipant, generateReceipt);

module.exports = router;
