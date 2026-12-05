const express = require('express');
const router = express.Router();
const { submitLead, receiveGoogleAdsWebhook } = require('../controllers/leadController');
const { leadSubmissionLimiter } = require('../middleware/rateLimiter');

// POST /api/leads - public enquiry submission with rate limiting
router.post('/', leadSubmissionLimiter, submitLead);

// POST /api/leads/google-ads-webhook - Google Ads Lead Form Asset webhook
router.post('/google-ads-webhook', receiveGoogleAdsWebhook);

module.exports = router;
