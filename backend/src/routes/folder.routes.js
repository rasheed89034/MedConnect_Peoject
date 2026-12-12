const router = require('express').Router();
const folder = require('../controllers/folder.controller');
const requireAuth = require('../middleware/auth.middleware');
const requireRole = require('../middleware/role.middleware');

router.use(requireAuth, requireRole('Patient'));
router.post('/', folder.createFolder);
router.get('/', folder.getMyFolders);
router.delete('/:id', folder.deleteFolder);

module.exports = router;