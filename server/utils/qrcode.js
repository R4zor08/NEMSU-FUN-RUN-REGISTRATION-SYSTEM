const QRCode = require('qrcode');

const generateQRCode = async (data) => {
  try {
    const qrString = await QRCode.toDataURL(JSON.stringify(data), {
      errorCorrectionLevel: 'L',
      margin: 4,
      width: 300
    });
    return qrString;
  } catch (error) {
    throw new Error('Failed to generate QR code');
  }
};

module.exports = { generateQRCode };
