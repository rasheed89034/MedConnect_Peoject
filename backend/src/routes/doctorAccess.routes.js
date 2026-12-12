const router = require('express').Router();
const doctorAccess = require('../controllers/doctorAccess.controller');
const requireAuth = require('../middleware/auth.middleware');
const requireRole = require('../middleware/role.middleware');

router.get(
    '/patient-by-cnic/:cnic',
    requireAuth,
    requireRole('Doctor', 'Administrator'),
    doctorAccess.getPatientByCnic
);

module.exports = router;