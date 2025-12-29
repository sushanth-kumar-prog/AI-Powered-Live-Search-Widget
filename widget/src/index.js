import { io } from "socket.io-client";

const STYLES = `
.ai-widget-bubble {
    position: fixed;
    bottom: 20px;
    right: 20px;
    width: 60px;
    height: 60px;
    background: #000;
    border-radius: 50%;
    cursor: pointer;
    box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 99999;
    transition: transform 0.2s;
}
.ai-widget-bubble:hover {
    transform: scale(1.05);
}
.ai-widget-bubble svg {
    width: 30px;
    height: 30px;
    fill: #fff;
}
.ai-widget-window {
    position: fixed;
    bottom: 90px;
    right: 20px;
    width: 380px;
    height: 600px;
    max-height: 80vh;
    background: #fff;
    border-radius: 12px;
    box-shadow: 0 8px 24px rgba(0,0,0,0.2);
    display: flex;
    flex-direction: column;
    z-index: 99999;
    opacity: 0;
    transform: translateY(20px);
    pointer-events: none;
    transition: all 0.3s ease;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
    overflow: hidden;
}
.ai-widget-window.open {
    opacity: 1;
    transform: translateY(0);
    pointer-events: all;
}
.ai-widget-header {
    padding: 16px;
    background: #f8f9fa;
    border-bottom: 1px solid #ebebeb;
    font-weight: 600;
    display: flex;
    justify-content: space-between;
    align-items: center;
}
.ai-widget-content {
    flex: 1;
    overflow-y: auto;
    padding: 16px;
    display: flex;
    flex-direction: column;
    gap: 12px;
}
.ai-message {
    padding: 10px 14px;
    border-radius: 8px;
    max-width: 85%;
    line-height: 1.5;
    font-size: 14px;
}
.ai-message.user {
    background: #007AFF;
    color: white;
    align-self: flex-end;
}
.ai-message.bot {
    background: #F1F3F5;
    color: #333;
    align-self: flex-start;
}
.ai-widget-input-area {
    padding: 16px;
    border-top: 1px solid #ebebeb;
    display: flex;
    gap: 8px;
}
.ai-widget-input {
    flex: 1;
    padding: 10px;
    border: 1px solid #ddd;
    border-radius: 20px;
    outline: none;
    font-size: 14px;
}
.ai-widget-input:focus {
    border-color: #007AFF;
}
.ai-widget-send {
    background: #007AFF;
    color: white;
    border: none;
    width: 36px;
    height: 36px;
    border-radius: 50%;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
}
.ai-widget-send:disabled {
    background: #ccc;
    cursor: not-allowed;
}
`;

class AISearchWidget {
    constructor(config) {
        this.config = config || {};
        this.isOpen = false;
        this.sessionId = Math.random().toString(36).substring(7);
        this.socket = null;
        this.scrapedChunks = null;
        this.isProcessing = false;

        this.init();
    }

    init() {
        this.injectStyles();
        this.createUI();
        this.setupSocket();
    }

    injectStyles() {
        const style = document.createElement('style');
        style.textContent = STYLES;
        document.head.appendChild(style);
    }

    createUI() {
        // Bubble
        this.bubble = document.createElement('div');
        this.bubble.className = 'ai-widget-bubble';
        this.bubble.innerHTML = `<svg viewBox="0 0 24 24"><path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H6l-2 2V4h16v12z"/></svg>`;
        this.bubble.onclick = () => this.toggle();
        document.body.appendChild(this.bubble);

        // Window
        this.window = document.createElement('div');
        this.window.className = 'ai-widget-window';
        this.window.innerHTML = `
            <div class="ai-widget-header">
                <span>AI Page Assistant</span>
                <span style="cursor:pointer" onclick="window.aiSearchWidget.toggle()">✕</span>
            </div>
            <div class="ai-widget-content" id="ai-widget-messages">
                <div class="ai-message bot">Hello! Ask me anything about this page.</div>
            </div>
            <div class="ai-widget-input-area">
                <input type="text" class="ai-widget-input" placeholder="Type a question..." id="ai-widget-input">
                <button class="ai-widget-send" id="ai-widget-send">
                    <svg style="width:16px;height:16px;fill:white" viewBox="0 0 24 24"><path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/></svg>
                </button>
            </div>
        `;
        document.body.appendChild(this.window);

        // Events
        this.input = this.window.querySelector('#ai-widget-input');
        this.sendBtn = this.window.querySelector('#ai-widget-send');
        this.messages = this.window.querySelector('#ai-widget-messages');

        this.sendBtn.onclick = () => this.handleSearch();
        this.input.onkeypress = (e) => {
            if (e.key === 'Enter') this.handleSearch();
        };
    }

    setupSocket() {
        // Assuming backend runs on localhost:4000 for now. In prod, this would be config.backendUrl
        this.socket = io('http://localhost:4000');

        this.socket.on('connect', () => {
            console.log('Connected to AI Search Backend');
            this.socket.emit('join-session', this.sessionId);
        });

        this.socket.on('search:stream', (data) => {
            if (this.currentBotMessage) {
                this.currentBotMessage.textContent += data.token;
                this.scrollToBottom();
            }
        });

        this.socket.on('search:end', () => {
            this.isProcessing = false;
            this.input.disabled = false;
            this.input.focus();
        });

        this.socket.on('search:error', (data) => {
            this.appendMessage('bot', `Error: ${data.message}`);
            this.isProcessing = false;
            this.input.disabled = false;
        });
    }

    toggle() {
        this.isOpen = !this.isOpen;
        this.window.classList.toggle('open', this.isOpen);

        if (this.isOpen && !this.scrapedChunks) {
            this.scrapeContent();
        }
        if (this.isOpen) {
            setTimeout(() => this.input.focus(), 300);
        }
    }

    scrapeContent() {
        console.log("Scraping content...");
        const walker = document.createTreeWalker(
            document.body,
            NodeFilter.SHOW_TEXT,
            {
                acceptNode: (node) => {
                    const tag = node.parentElement.tagName.toLowerCase();
                    if (['script', 'style', 'nav', 'footer', 'noscript'].includes(tag)) {
                        return NodeFilter.FILTER_REJECT;
                    }
                    if (node.textContent.trim().length < 20) {
                        return NodeFilter.FILTER_SKIP;
                    }
                    return NodeFilter.FILTER_ACCEPT;
                }
            }
        );

        const chunks = [];
        let currentNode;
        while (currentNode = walker.nextNode()) {
            // Simple chunking: just push paragraphs for now. 
            // Phase 4 can optimize this to 500-char blocks.
            chunks.push(currentNode.textContent.trim());
        }

        // Combine small chunks
        const combinedChunks = [];
        let currentChunk = "";

        chunks.forEach(text => {
            if (currentChunk.length + text.length > 500) {
                combinedChunks.push(currentChunk);
                currentChunk = text;
            } else {
                currentChunk += (currentChunk ? " " : "") + text;
            }
        });
        if (currentChunk) combinedChunks.push(currentChunk);

        this.scrapedChunks = combinedChunks;
        console.log(`Scraped ${this.scrapedChunks.length} chunks`);
    }

    async handleSearch() {
        const query = this.input.value.trim();
        if (!query || this.isProcessing) return;

        this.isProcessing = true;
        this.input.disabled = true;
        this.appendMessage('user', query);
        this.input.value = '';

        // Create container for bot response
        this.currentBotMessage = this.appendMessage('bot', '');

        try {
            await fetch('http://localhost:4000/search', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    apiKey: this.config.key,
                    sessionId: this.sessionId,
                    query: query,
                    chunks: this.scrapedChunks // Send context!
                })
            });
        } catch (e) {
            console.error(e);
            this.currentBotMessage.textContent = "Error connecting to server.";
            this.isProcessing = false;
            this.input.disabled = false;
        }
    }

    appendMessage(type, text) {
        const msg = document.createElement('div');
        msg.className = `ai-message ${type}`;
        msg.textContent = text;
        this.messages.appendChild(msg);
        this.scrollToBottom();
        return msg;
    }

    scrollToBottom() {
        this.messages.scrollTop = this.messages.scrollHeight;
    }
}

// Auto-initialize
if (document.currentScript) {
    const key = document.currentScript.getAttribute('data-key');
    if (key) {
        window.aiSearchWidget = new AISearchWidget({ key });
    }
} else {
    // Fallback for dev/manual init
    window.AISearchWidget = AISearchWidget;
}
