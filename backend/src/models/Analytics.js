const mongoose = require('mongoose');

const AnalyticsSchema = new mongoose.Schema({
    sessionId: { type: String, required: true },
    query: { type: String, required: true },
    responseLength: { type: Number }, // Number of characters/tokens
    latencyMs: { type: Number },
    timestamp: { type: Date, default: Date.now },
    successful: { type: Boolean, default: true }
});

module.exports = mongoose.model('Analytics', AnalyticsSchema);
