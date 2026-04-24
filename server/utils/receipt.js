const generateReceipt = (user, registration, price) => {
  const receiptNumber = `R-${registration._id.toString().slice(-4).toUpperCase().padStart(4, '0')}`;
  const dateStr = registration.createdAt.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>NEMSU Fun Run - Receipt</title>
  <style>
    body { font-family: 'Segoe UI', Arial, sans-serif; margin: 40px; background: #f0f4f8; }
    .receipt { border: 2px solid #3b82f6; padding: 30px; max-width: 700px; margin: 0 auto; border-radius: 12px; background: white; }
    .header { text-align: center; margin-bottom: 24px; border-bottom: 2px solid #e5e7eb; padding-bottom: 20px; }
    .receipt-title { font-size: 24px; font-weight: 700; margin: 10px 0; color: #1e3a8a; }
    .receipt-subtitle { font-size: 14px; color: #6b7280; }
    .details { margin: 24px 0; }
    .details-row { display: flex; margin-bottom: 12px; padding: 8px 0; border-bottom: 1px solid #f3f4f6; }
    .details-label { width: 180px; font-weight: 600; color: #374151; }
    .details-value { flex: 1; color: #1f2937; }
    .footer { margin-top: 40px; text-align: center; color: #6b7280; font-size: 13px; border-top: 2px solid #e5e7eb; padding-top: 20px; }
    .amount { font-size: 20px; font-weight: 700; color: #059669; }
  </style>
</head>
<body>
  <div class="receipt">
    <div class="header">
      <h1 class="receipt-title">NEMSU Fun Run 2025</h1>
      <p class="receipt-subtitle">Official Registration Receipt</p>
    </div>
    <div class="details">
      <div class="details-row">
        <div class="details-label">Receipt Number:</div>
        <div class="details-value">${receiptNumber}</div>
      </div>
      <div class="details-row">
        <div class="details-label">Date:</div>
        <div class="details-value">${dateStr}</div>
      </div>
      <div class="details-row">
        <div class="details-label">Participant Name:</div>
        <div class="details-value">${user.fullName}</div>
      </div>
      <div class="details-row">
        <div class="details-label">Email:</div>
        <div class="details-value">${user.email}</div>
      </div>
      <div class="details-row">
        <div class="details-label">Race Category:</div>
        <div class="details-value">${registration.category}</div>
      </div>
      <div class="details-row">
        <div class="details-label">Bib Number:</div>
        <div class="details-value">${registration.bibNumber}</div>
      </div>
      <div class="details-row">
        <div class="details-label">T-shirt Size:</div>
        <div class="details-value">${registration.tshirtSize}</div>
      </div>
      <div class="details-row">
        <div class="details-label">Amount Paid:</div>
        <div class="details-value amount">₱${price}</div>
      </div>
      <div class="details-row">
        <div class="details-label">Payment Status:</div>
        <div class="details-value" style="color: ${registration.paymentStatus === 'paid' ? '#059669' : '#d97706'}; font-weight: 600;">${registration.paymentStatus.toUpperCase()}</div>
      </div>
    </div>
    <div class="footer">
      <p>Thank you for registering for NEMSU Fun Run 2025!</p>
      <p>For inquiries, please contact: funrun@nemsu.edu.ph</p>
    </div>
  </div>
</body>
</html>`;
};

module.exports = { generateReceipt };
