const express = require('express');
const cors = require('cors');
const path = require('path');

const authRoutes = require('./routes/auth.routes');
const folderRoutes = require('./routes/folder.routes');
const recordRoutes = require('./routes/record.routes');
const doctorAccessRoutes = require('./routes/doctorAccess.routes');
const aiRoutes = require('./routes/ai.routes');

const app = express();

app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', message: 'MedConnect Express API is running' });
});

app.use('/api/auth', authRoutes);
app.use('/api/folders', folderRoutes);
app.use('/api/records', recordRoutes);
app.use('/api/doctor', doctorAccessRoutes);
app.use('/api/ai', aiRoutes);

// Global error handler (including Multer file upload errors)
app.use((err, req, res, next) => {
    res.status(400).json({ message: err.message || 'Something went wrong' });
});

module.exports = app;