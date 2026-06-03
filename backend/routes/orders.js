const express = require('express');
const router = express.Router();
const { api } = require('../utils/apiClient');
const { extractToken, requireAuth } = require('../middleware/extractToken');

// Apply token extraction and require auth for all routes
router.use(extractToken);
router.use(requireAuth);

// ============================================
// 1. GET /api/orders
// ============================================
router.get('/', async (req, res) => {
  try {
    const result = await api.orders.getAll(req.token, req.query);
    res.json(result);
  } catch (error) {
    res.status(error.status || 500).json({
      success: false,
      error: error.message,
    });
  }
});

// ============================================
// 2. POST /api/orders
// ============================================
router.post('/', async (req, res) => {
  try {
    const result = await api.orders.create(req.token, req.body);
    res.status(201).json(result);
  } catch (error) {
    res.status(error.status || 500).json({
      success: false,
      error: error.message,
      details: error.data?.details || null,
    });
  }
});

// ============================================
// 3. GET /api/orders/:id
// ============================================
router.get('/:id', async (req, res) => {
  try {
    const result = await api.orders.getById(req.token, req.params.id);
    res.json(result);
  } catch (error) {
    res.status(error.status || 500).json({
      success: false,
      error: error.message,
    });
  }
});

// ============================================
// 4. PUT /api/orders/:id/status
// ============================================
router.put('/:id/status', async (req, res) => {
  try {
    const result = await api.orders.updateStatus(req.token, req.params.id, req.body);
    res.json(result);
  } catch (error) {
    res.status(error.status || 500).json({
      success: false,
      error: error.message,
    });
  }
});

// Legacy PATCH endpoint for backward compatibility
router.patch('/:id/status', async (req, res) => {
  try {
    const result = await api.orders.updateStatus(req.token, req.params.id, req.body);
    res.json(result);
  } catch (error) {
    res.status(error.status || 500).json({
      success: false,
      error: error.message,
    });
  }
});

module.exports = router;