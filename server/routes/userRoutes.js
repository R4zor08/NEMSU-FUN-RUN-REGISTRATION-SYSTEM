const express = require('express');
const router = express.Router();
const { getProfile, updateProfile, uploadProfilePicture } = require('../controllers/userController');
const { auth, isParticipant } = require('../middleware/auth');

router.get('/profile', auth, isParticipant, getProfile);
router.put('/profile', auth, isParticipant, updateProfile);
router.post('/upload-profile-picture', auth, isParticipant, uploadProfilePicture);

module.exports = router;
