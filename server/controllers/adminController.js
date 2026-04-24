const User = require('../models/User');
const Registration = require('../models/Registration');

const PRICES = { '3K': 350, '5K': 450, '10K': 550 };

exports.getStats = async (req, res) => {
  try {
    const totalRegistrations = await Registration.countDocuments();

    const registrations = await Registration.find();
    let totalRevenue = 0;
    for (const reg of registrations) {
      if (reg.paymentStatus === 'paid') {
        totalRevenue += PRICES[reg.category] || 0;
      }
    }

    const pendingPayments = await Registration.countDocuments({ paymentStatus: 'pending' });

    const categoryStats = {};
    for (const cat of ['3K', '5K', '10K']) {
      categoryStats[cat] = await Registration.countDocuments({ category: cat });
    }

    const now = new Date();
    const trendStats = [];
    for (let i = 7; i >= 0; i--) {
      const date = new Date(now);
      date.setDate(date.getDate() - i);
      date.setHours(0, 0, 0, 0);
      const nextDate = new Date(date);
      nextDate.setDate(nextDate.getDate() + 1);

      const count = await Registration.countDocuments({
        createdAt: { $gte: date, $lt: nextDate }
      });

      trendStats.push({
        date: date.toISOString().split('T')[0],
        count
      });
    }

    res.json({
      success: true,
      stats: {
        totalRegistrations,
        totalRevenue,
        pendingPayments,
        categoryDistribution: categoryStats,
        registrationTrend: trendStats
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getParticipants = async (req, res) => {
  try {
    const registrations = await Registration.find().populate('userId', 'fullName email contactNumber gender');

    const participants = registrations.map(reg => ({
      id: reg.userId._id,
      name: reg.userId.fullName,
      email: reg.userId.email,
      contactNumber: reg.userId.contactNumber,
      gender: reg.userId.gender,
      category: reg.category,
      registrationDate: reg.createdAt,
      paymentStatus: reg.paymentStatus,
      bibNumber: reg.bibNumber,
      tshirtSize: reg.tshirtSize
    }));

    res.json({
      success: true,
      participants
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getParticipant = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'Participant not found' });
    }

    const registration = await Registration.findOne({ userId: req.params.id });

    res.json({
      success: true,
      participant: {
        id: user._id,
        name: user.fullName,
        email: user.email,
        contactNumber: user.contactNumber,
        gender: user.gender,
        category: registration?.category || null,
        registrationDate: registration?.createdAt || null,
        paymentStatus: registration?.paymentStatus || null,
        bibNumber: registration?.bibNumber || null,
        tshirtSize: registration?.tshirtSize || null
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.updateParticipant = async (req, res) => {
  try {
    const { fullName, email, contactNumber, gender, category, paymentStatus, tshirtSize, bibNumber } = req.body;

    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'Participant not found' });
    }

    if (fullName) user.fullName = fullName;
    if (email && email !== user.email) {
      const existing = await User.findOne({ email });
      if (existing) {
        return res.status(400).json({ success: false, message: 'Email already exists' });
      }
      user.email = email;
    }
    if (contactNumber) user.contactNumber = contactNumber;
    if (gender) user.gender = gender;
    await user.save();

    const registration = await Registration.findOne({ userId: req.params.id });
    if (registration) {
      if (category) registration.category = category;
      if (paymentStatus) registration.paymentStatus = paymentStatus;
      if (tshirtSize) registration.tshirtSize = tshirtSize;
      if (bibNumber && bibNumber !== registration.bibNumber) {
        const existingBib = await Registration.findOne({ bibNumber });
        if (existingBib) {
          return res.status(400).json({ success: false, message: 'Bib number already exists' });
        }
        registration.bibNumber = bibNumber;
      }
      await registration.save();
    }

    res.json({
      success: true,
      message: 'Participant updated successfully',
      participant: {
        id: user._id,
        name: user.fullName,
        email: user.email,
        contactNumber: user.contactNumber,
        gender: user.gender,
        category: registration?.category || null,
        registrationDate: registration?.createdAt || null,
        paymentStatus: registration?.paymentStatus || null,
        bibNumber: registration?.bibNumber || null,
        tshirtSize: registration?.tshirtSize || null
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.deleteParticipant = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'Participant not found' });
    }

    await Registration.deleteOne({ userId: req.params.id });
    await user.deleteOne();

    res.json({
      success: true,
      message: 'Participant deleted successfully'
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.exportParticipants = async (req, res) => {
  try {
    const registrations = await Registration.find().populate('userId', 'fullName email');

    const csvData = ['Full Name,Email,Category,Bib Number,Registration Date,Payment Status,T-shirt Size'];

    for (const reg of registrations) {
      csvData.push(
        `${reg.userId.fullName},${reg.userId.email},${reg.category},` +
        `${reg.bibNumber},${reg.createdAt.toISOString()},` +
        `${reg.paymentStatus},${reg.tshirtSize}`
      );
    }

    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename=participants.csv');
    res.send(csvData.join('\n'));
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
