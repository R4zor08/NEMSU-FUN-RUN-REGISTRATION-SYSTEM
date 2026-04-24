const jwt = require('jsonwebtoken');

const auth = (req, res, next) => {
  const token = req.header('Authorization')?.replace('Bearer ', '');

  if (!token) {
    return res.status(401).json({ success: false, message: 'No token, authorization denied' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({ success: false, message: 'Token is not valid' });
  }
};

const isAdmin = (req, res, next) => {
  if (req.user.role !== 'administrator') {
    return res.status(403).json({ success: false, message: 'Admin access required' });
  }
  next();
};

const isParticipant = (req, res, next) => {
  if (req.user.role !== 'participant') {
    return res.status(403).json({ success: false, message: 'Participant access required' });
  }
  next();
};

module.exports = { auth, isAdmin, isParticipant };
