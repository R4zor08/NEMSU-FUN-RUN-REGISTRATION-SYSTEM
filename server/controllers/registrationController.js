const { v4: uuidv4 } = require('uuid');
const User = require('../models/User');
const Registration = require('../models/Registration');
const { generateQRCode } = require('../utils/qrcode');
const { generateReceipt } = require('../utils/receipt');

const PRICES = { '3K': 350, '5K': 450, '10K': 550 };

exports.registerEvent = async (req, res) => {
  try {
    const { category, tshirtSize, paymentMethod } = req.body;

    const existingReg = await Registration.findOne({ userId: req.user.id });
    if (existingReg) {
      return res.status(400).json({ success: false, message: 'Already registered for an event' });
    }

    const prefix = category[0];
    const randomNum = (uuidv4().replace(/\D/g, '').slice(0, 4) % 9000 + 1000);
    const bibNumber = `${prefix}${randomNum}`;

    const registration = await Registration.create({
      userId: req.user.id,
      category,
      paymentStatus: 'paid',
      bibNumber,
      tshirtSize: tshirtSize || 'M'
    });

    res.status(201).json({
      success: true,
      message: 'Registration successful',
      registration: {
        category: registration.category,
        registrationDate: registration.createdAt,
        paymentStatus: registration.paymentStatus,
        bibNumber: registration.bibNumber,
        tshirtSize: registration.tshirtSize
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.generateQR = async (req, res) => {
  try {
    const registration = await Registration.findOne({ userId: req.user.id });
    if (!registration) {
      return res.status(400).json({ success: false, message: 'Not registered for any event' });
    }

    const user = await User.findById(req.user.id);
    const qrData = {
      id: user._id,
      name: user.fullName,
      email: user.email,
      category: registration.category,
      bibNumber: registration.bibNumber
    };

    const qrCodeBase64 = await generateQRCode(qrData);

    res.json({
      success: true,
      qrcode: qrCodeBase64
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.generateReceipt = async (req, res) => {
  try {
    const registration = await Registration.findOne({ userId: req.user.id });
    if (!registration) {
      return res.status(400).json({ success: false, message: 'Not registered for any event' });
    }

    const user = await User.findById(req.user.id);
    const receiptHtml = generateReceipt(user, registration, PRICES[registration.category]);

    res.setHeader('Content-Type', 'text/html');
    res.setHeader('Content-Disposition', `attachment; filename=NEMSU_Fun_Run_Receipt_${registration.bibNumber}.html`);
    res.send(receiptHtml);
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
