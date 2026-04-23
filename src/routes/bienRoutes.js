const express = require('express');
const router = express.Router();
const { getBiens, getBien, postBien, putBien, removeBien } = require('../controllers/bienController');
const { verifyToken } = require('../middlewares/authMiddleware');

router.get('/', getBiens);
router.get('/:id', getBien);
router.post('/', verifyToken, postBien);
router.put('/:id', verifyToken, putBien);
router.delete('/:id', verifyToken, removeBien);

module.exports = router;