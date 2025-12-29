const express = require('express');
const router = express.Router();
const Analytics = require('../models/Analytics');
const WidgetConfig = require('../models/WidgetConfig');

// GET /api/admin/stats
router.get('/stats', async (req, res) => {
    try {
        const totalQueries = await Analytics.countDocuments();

        // Simple aggregation for average latency
        const avgLatencyResult = await Analytics.aggregate([
            { $group: { _id: null, avgLatency: { $avg: '$latencyMs' } } }
        ]);
        const avgLatency = avgLatencyResult[0] ? Math.round(avgLatencyResult[0].avgLatency) : 0;

        // Count successful vs failed
        const successfulQueries = await Analytics.countDocuments({ successful: true });

        res.json({
            totalQueries,
            avgLatency: `${avgLatency}ms`,
            successfulQueries
        });
    } catch (error) {
        console.error('Stats Error:', error);
        res.status(500).json({ error: 'Failed to fetch stats' });
    }
});

// GET /api/admin/config
router.get('/config', async (req, res) => {
    try {
        let config = await WidgetConfig.findOne();
        if (!config) {
            // Create default if not exists
            config = await WidgetConfig.create({});
        }
        res.json(config);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch config' });
    }
});

// POST /api/admin/config
router.post('/config', async (req, res) => {
    try {
        const { title, welcomeMsg, theme, position } = req.body;

        // Upsert logic: update the first document found, or create new
        const config = await WidgetConfig.findOneAndUpdate(
            {},
            { title, welcomeMsg, theme, position, updatedAt: Date.now() },
            { new: true, upsert: true, setDefaultsOnInsert: true }
        );

        res.json(config);
    } catch (error) {
        res.status(500).json({ error: 'Failed to update config' });
    }
});

module.exports = router;
