const router = require('express').Router();
const record = require('../controllers/record.controller');
const requireAuth = require('../middleware/auth.middleware');
const requireRole = require('../middleware/role.middleware');
const upload = require('../middleware/upload.middleware');

router.use(requireAuth, requireRole('Patient'));
router.post('/folder/:folderId', upload.single('file'), record.uploadRecord);
router.get('/folder/:folderId', record.getFolderRecords);
router.delete('/:id', record.deleteRecord);

module.exports = router;