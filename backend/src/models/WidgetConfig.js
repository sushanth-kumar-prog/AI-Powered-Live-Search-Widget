const mongoose = require('mongoose');

const WidgetConfigSchema = new mongoose.Schema({
    title: { type: String, default: 'AI Search Helper' },
    welcomeMsg: { type: String, default: 'How can I assist you today?' },
    theme: { type: String, enum: ['cyan', 'pink', 'green'], default: 'cyan' },
    position: { type: String, enum: ['bottom-right', 'bottom-left'], default: 'bottom-right' },
    updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('WidgetConfig', WidgetConfigSchema);
