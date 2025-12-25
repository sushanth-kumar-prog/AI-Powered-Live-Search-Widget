console.log("AI Search Widget Loaded");

class AISearchWidget {
    constructor(config) {
        this.config = config || {};
        this.init();
    }

    init() {
        console.log("Initializing AI Search Widget with config:", this.config);
        // Will inject UI here later
    }
}

// Auto-initialize if script tag has data attributes
if (document.currentScript) {
    const key = document.currentScript.getAttribute('data-key');
    if (key) {
        window.aiSearchWidget = new AISearchWidget({ key });
    }
}

window.AISearchWidget = AISearchWidget;
