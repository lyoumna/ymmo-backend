const express = require('express');
const router = express.Router();
const { 
  getBiens, getBien, postBien, putBien, removeBien,
  statsPrixVille, statsParType, biensRecents, search
} = require('../controllers/bienController');
const { verifyToken } = require('../middlewares/authMiddleware');

// CRUD
router.get('/', getBiens);
router.get('/search', search);
router.get('/stats/ville', statsPrixVille);
router.get('/stats/type', statsParType);
router.get('/recents', biensRecents);
router.get('/:id', getBien);
router.post('/', verifyToken, postBien);
router.put('/:id', verifyToken, putBien);
router.delete('/:id', verifyToken, removeBien);

module.exports = router;