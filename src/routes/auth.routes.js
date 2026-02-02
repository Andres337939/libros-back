const express = require('express');
const router = express.Router();
const authController = require('../controllers/auth.controller');

/**
 * @swagger
 * /api/auth/test:
 *   get:
 *     summary: Ruta de prueba del módulo Auth
 *     tags: [Auth]
 *     responses:
 *       200:
 *         description: Auth funcionando correctamente
 */
router.get('/test', (req, res) => {
  res.json({ ok: true, message: 'Auth route works 🔥' });
});

// 🟢 REGISTRO
router.post('/register', authController.register);

// 🔵 LOGIN
router.post('/login', authController.login);

// 📋 USUARIOS (SIN TOKEN)
router.get('/users', authController.listUsers);
router.delete('/users/:id', authController.deleteUser);

module.exports = router;
