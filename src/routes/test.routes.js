const express = require('express');
const router = express.Router();

/**
 * @swagger
 * /api/test:
 *   get:
 *     summary: Ruta de prueba global
 *     tags: [Test]
 *     responses:
 *       200:
 *         description: Test funcionando
 */
router.get('/test', (req, res) => {
  res.json({ ok: true, message: 'Test funciona 🔥' });
});

module.exports = router;
