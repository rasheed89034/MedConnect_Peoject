const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const cleanCnic = (val = '') => String(val).replace(/\D/g, '');

const signToken = (user) =>
  jwt.sign(
    { id: user._id, role: user.role, email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );

exports.register = async (req, res) => {
  try {
    const { name, email, password, role, cnic, phone, whatsapp, city, specialty, hospital, experience, fee } = req.body;
    const digits = cleanCnic(cnic);

    if (!name || !email || !password || password.length < 6) {
      return res.status(400).json({ message: 'Name, email, and password (min 6 chars) are required.' });
    }
    if (digits.length !== 13) {
      return res.status(400).json({ message: 'A valid 13-digit CNIC number is required.' });
    }

    const existing = await User.findOne({ $or: [{ email: email.toLowerCase() }, { cnic: digits }] });
    if (existing) {
      return res.status(409).json({ message: 'An account with this email or CNIC already exists.' });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const user = await User.create({
      name: name.trim(),
      email: email.toLowerCase().trim(),
      passwordHash,
      role: ['Patient', 'Doctor', 'Administrator'].includes(role) ? role : 'Patient',
      cnic: digits,
      phone: phone || '',
      whatsapp: whatsapp || phone || '',
      city: city || 'Islamabad',
      specialty: specialty || '',
      hospital: hospital || '',
      experience: experience || '',
      fee: fee || ''
    });

    const token = signToken(user);
    const safeUser = user.toObject();
    delete safeUser.passwordHash;

    res.status(201).json({ token, user: safeUser });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email: (email || '').toLowerCase().trim() });
    if (!user) return res.status(401).json({ message: 'Invalid email or password.' });
    if (user.status === 'Suspended') return res.status(403).json({ message: 'Account is suspended.' });

    const ok = await bcrypt.compare(password || '', user.passwordHash);
    if (!ok) return res.status(401).json({ message: 'Invalid email or password.' });

    const token = signToken(user);
    const safeUser = user.toObject();
    delete safeUser.passwordHash;

    res.json({ token, user: safeUser });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-passwordHash');
    if (!user) return res.status(404).json({ message: 'User not found.' });
    res.json({ user });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};