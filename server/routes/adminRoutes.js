const express = require('express');
const router = express.Router();
const { getStats, getParticipants, getParticipant, updateParticipant, deleteParticipant, exportParticipants } = require('../controllers/adminController');
const { auth, isAdmin } = require('../middleware/auth');

router.get('/stats', auth, isAdmin, getStats);
router.get('/participants', auth, isAdmin, getParticipants);
router.get('/participants/:id', auth, isAdmin, getParticipant);
router.put('/participants/:id', auth, isAdmin, updateParticipant);
router.delete('/participants/:id', auth, isAdmin, deleteParticipant);
router.get('/export-participants', auth, isAdmin, exportParticipants);

module.exports = router;
