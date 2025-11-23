import express from 'express';

const router = express.Router();

// Ping endpoint
router.get('/ping', (req, res) => {
  console.log('📨 Ping request received');
  res.json({
    message: 'pong',
    timestamp: new Date().toISOString(),
    status: 'success'
  });
});

export { router as pingRoute };
