const User = require('../models/User');
const Registration = require('../models/Registration');
const upload = require('../middleware/upload');

exports.getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    const registration = await Registration.findOne({ userId: user._id });

    res.json({
      success: true,
      user: {
        id: user._id,
        email: user.email,
        fullName: user.fullName,
        contactNumber: user.contactNumber,
        gender: user.gender,
        profilePicture: user.profilePicture,
        registration: registration ? {
          category: registration.category,
          registrationDate: registration.createdAt,
          paymentStatus: registration.paymentStatus,
          bibNumber: registration.bibNumber,
          tshirtSize: registration.tshirtSize
        } : null
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.updateProfile = async (req, res) => {
  try {
    const { fullName, contactNumber } = req.body;

    const user = await User.findByIdAndUpdate(
      req.user.id,
      { fullName, contactNumber },
      { new: true }
    );

    res.json({
      success: true,
      message: 'Profile updated successfully',
      user: {
        id: user._id,
        email: user.email,
        fullName: user.fullName,
        contactNumber: user.contactNumber,
        gender: user.gender,
        profilePicture: user.profilePicture
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.uploadProfilePicture = async (req, res) => {
  try {
    const uploadSingle = upload.single('profilePicture');

    uploadSingle(req, res, async function(err) {
      if (err) {
        return res.status(400).json({ success: false, message: err.message });
      }

      if (!req.file) {
        return res.status(400).json({ success: false, message: 'No file uploaded' });
      }

      const user = await User.findByIdAndUpdate(
        req.user.id,
        { profilePicture: req.file.filename },
        { new: true }
      );

      res.json({
        success: true,
        message: 'Profile picture uploaded successfully',
        filename: req.file.filename
      });
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
