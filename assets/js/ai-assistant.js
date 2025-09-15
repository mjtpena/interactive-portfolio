/**
 * AI-Powered Assistant Integration
 * Intelligent Q&A system for data engineering topics
 * Created for Michael John Peña's Interactive Portfolio
 */

class AIAssistant {
    constructor() {
        this.isActive = false;
        this.conversationHistory = JSON.parse(localStorage.getItem('ai-conversation-history') || '[]');
        this.knowledgeBase = this.initializeKnowledgeBase();
        this.currentContext = null;
        this.isTyping = false;

        this.initializeAssistant();
    }

    initializeKnowledgeBase() {
        return {
            // Data Engineering Topics
            'data engineering': {
                description: 'Data engineering involves building systems and infrastructure for collecting, storing, and analyzing data at scale.',
                examples: ['ETL pipelines', 'Data warehouses', 'Stream processing', 'Data lakes'],
                code_samples: {
                    python: 'import pandas as pd\nimport numpy as np\n\n# Data transformation example\ndef transform_data(df):\n    return df.groupby("category").agg({"sales": "sum", "quantity": "mean"})'
                }
            },

            'python': {
                description: 'Python is a versatile programming language excellent for data processing, automation, and web development.',
                libraries: ['pandas', 'numpy', 'scikit-learn', 'fastapi', 'pyspark'],
                code_samples: {
                    data_processing: 'import pandas as pd\n\n# Load and process CSV data\ndf = pd.read_csv("data.csv")\nresult = df.groupby("category").sum()\nprint(result.head())',
                    api: 'from fastapi import FastAPI\n\napp = FastAPI()\n\n@app.get("/health")\ndef health_check():\n    return {"status": "healthy"}'
                }
            },

            'cloud platforms': {
                aws: 'Amazon Web Services - comprehensive cloud platform with services like S3, Lambda, RDS, and Redshift.',
                azure: 'Microsoft Azure - cloud computing platform with strong integration with Microsoft ecosystem.',
                gcp: 'Google Cloud Platform - Google\'s cloud offering with excellent AI/ML and data analytics services.',
                best_practices: ['Infrastructure as Code', 'Auto-scaling', 'Cost optimization', 'Security first']
            },

            'apis': {
                description: 'Application Programming Interfaces enable systems to communicate and share data.',
                types: ['REST', 'GraphQL', 'gRPC', 'WebSockets'],
                code_samples: {
                    rest_api: 'fetch("/api/users")\n  .then(response => response.json())\n  .then(data => console.log(data))',
                    fastapi: 'from fastapi import FastAPI\n\napp = FastAPI()\n\n@app.get("/users/{user_id}")\ndef get_user(user_id: int):\n    return {"user_id": user_id, "name": "John"}'
                }
            },

            'spark': {
                description: 'Apache Spark is a unified analytics engine for large-scale data processing.',
                components: ['Spark Core', 'Spark SQL', 'Spark Streaming', 'MLlib'],
                code_samples: {
                    pyspark: 'from pyspark.sql import SparkSession\n\nspark = SparkSession.builder.appName("DataProcessing").getOrCreate()\ndf = spark.read.csv("data.csv", header=True)\nresult = df.groupBy("category").count()\nresult.show()'
                }
            },

            'machine learning': {
                description: 'Machine Learning involves building systems that can learn and make decisions from data.',
                algorithms: ['Linear Regression', 'Random Forest', 'Neural Networks', 'Clustering'],
                libraries: ['scikit-learn', 'tensorflow', 'pytorch', 'xgboost'],
                workflow: ['Data Collection', 'Feature Engineering', 'Model Training', 'Evaluation', 'Deployment']
            },

            // Personal/Portfolio Questions
            'michael': {
                bio: 'Michael John Peña is a data engineering expert specializing in cloud platforms, API development, and data processing at scale.',
                expertise: ['Python', 'Data Engineering', 'Cloud Architecture', 'API Development', 'Machine Learning'],
                experience: 'Over 10 years in technology, focusing on building scalable data solutions and innovative applications.',
                contact: 'You can connect through this interactive portfolio or LinkedIn.'
            },

            'portfolio': {
                description: 'This interactive portfolio showcases data engineering skills through hands-on coding experiences.',
                features: ['Interactive code execution', 'Real-time data streams', 'Gamified learning', 'AI assistant'],
                tech_stack: ['Hugo', 'JavaScript', 'Python simulation', 'CSS animations', 'Progressive Web App']
            }
        };
    }

    initializeAssistant() {
        this.createAssistantUI();
        this.setupEventListeners();
        this.loadConversationHistory();
    }

    createAssistantUI() {
        const assistantHTML = `
            <div class="vscode-ai-assistant" id="ai-assistant" style="display: none;">
                <div class="vscode-assistant-header">
                    <div class="vscode-assistant-title">
                        <i class="codicon codicon-robot"></i>
                        AI Data Engineering Assistant
                        <span class="vscode-assistant-status" id="assistant-status">Ready to help!</span>
                    </div>
                    <div class="vscode-assistant-actions">
                        <button class="vscode-assistant-clear" id="clear-chat" title="Clear conversation">
                            <i class="codicon codicon-clear-all"></i>
                        </button>
                        <button class="vscode-assistant-close" id="close-assistant" title="Close assistant">
                            <i class="codicon codicon-close"></i>
                        </button>
                    </div>
                </div>

                <div class="vscode-chat-container">
                    <div class="vscode-chat-messages" id="chat-messages">
                        <div class="vscode-welcome-message">
                            <div class="vscode-message assistant-message">
                                <div class="vscode-message-avatar">
                                    <i class="codicon codicon-robot"></i>
                                </div>
                                <div class="vscode-message-content">
                                    <div class="vscode-message-text">
                                        👋 Hello! I'm your AI assistant specializing in data engineering, cloud platforms, and Python development. I can help you with:
                                        <br><br>
                                        • Data processing and ETL pipelines<br>
                                        • Cloud architecture (AWS, Azure, GCP)<br>
                                        • Python, Spark, and API development<br>
                                        • Machine learning concepts<br>
                                        • Michael's portfolio and experience<br>
                                        <br>
                                        What would you like to explore today?
                                    </div>
                                    <div class="vscode-message-time">Just now</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="vscode-chat-input-container">
                        <div class="vscode-chat-suggestions" id="chat-suggestions">
                            <button class="vscode-suggestion-btn" data-suggestion="What is data engineering?">
                                What is data engineering?
                            </button>
                            <button class="vscode-suggestion-btn" data-suggestion="Show me Python code examples">
                                Show me Python code examples
                            </button>
                            <button class="vscode-suggestion-btn" data-suggestion="Tell me about cloud platforms">
                                Tell me about cloud platforms
                            </button>
                            <button class="vscode-suggestion-btn" data-suggestion="What's in this portfolio?">
                                What's in this portfolio?
                            </button>
                        </div>

                        <div class="vscode-chat-input-wrapper">
                            <div class="vscode-typing-indicator" id="typing-indicator" style="display: none;">
                                <span></span><span></span><span></span>
                                AI is typing...
                            </div>
                            <div class="vscode-chat-input-row">
                                <textarea
                                    class="vscode-chat-input"
                                    id="chat-input"
                                    placeholder="Ask me anything about data engineering, Python, cloud platforms, or this portfolio..."
                                    rows="1"
                                ></textarea>
                                <button class="vscode-send-button" id="send-button">
                                    <i class="codicon codicon-send"></i>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="vscode-assistant-footer">
                    <div class="vscode-assistant-info">
                        💡 Tip: Try asking about specific technologies, code examples, or career advice!
                    </div>
                </div>
            </div>
        `;

        // Insert into editor area
        const editorArea = document.querySelector('.vscode-editor-content');
        if (editorArea) {
            editorArea.insertAdjacentHTML('beforeend', assistantHTML);
        }
    }

    setupEventListeners() {
        // Send button
        document.getElementById('send-button')?.addEventListener('click', () => {
            this.sendMessage();
        });

        // Enter key in input
        document.getElementById('chat-input')?.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                this.sendMessage();
            }
        });

        // Auto-resize textarea
        document.getElementById('chat-input')?.addEventListener('input', (e) => {
            const textarea = e.target;
            textarea.style.height = 'auto';
            textarea.style.height = Math.min(textarea.scrollHeight, 120) + 'px';
        });

        // Suggestion buttons
        document.getElementById('chat-suggestions')?.addEventListener('click', (e) => {
            if (e.target.classList.contains('vscode-suggestion-btn')) {
                const suggestion = e.target.dataset.suggestion;
                document.getElementById('chat-input').value = suggestion;
                this.sendMessage();
            }
        });

        // Clear chat
        document.getElementById('clear-chat')?.addEventListener('click', () => {
            this.clearConversation();
        });

        // Close assistant
        document.getElementById('close-assistant')?.addEventListener('click', () => {
            this.hideAssistant();
        });
    }

    async sendMessage() {
        const input = document.getElementById('chat-input');
        const message = input.value.trim();

        if (!message) return;

        // Clear input and suggestions
        input.value = '';
        input.style.height = 'auto';
        this.hideSuggestions();

        // Add user message
        this.addMessage(message, 'user');

        // Show typing indicator
        this.showTyping();

        // Simulate processing delay
        await this.delay(1000 + Math.random() * 2000);

        // Generate and add AI response
        const response = await this.generateResponse(message);
        this.hideTyping();
        this.addMessage(response, 'assistant');

        // Save conversation
        this.saveConversation();

        // Unlock achievement
        if (window.vscodeEnhanced) {
            window.vscodeEnhanced.unlockAchievement('ai_master');
        }
    }

    addMessage(text, sender) {
        const messagesContainer = document.getElementById('chat-messages');
        if (!messagesContainer) return;

        const messageElement = document.createElement('div');
        messageElement.className = `vscode-message ${sender}-message`;

        const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

        messageElement.innerHTML = `
            <div class="vscode-message-avatar">
                <i class="codicon codicon-${sender === 'user' ? 'account' : 'robot'}"></i>
            </div>
            <div class="vscode-message-content">
                <div class="vscode-message-text">${this.formatMessage(text)}</div>
                <div class="vscode-message-time">${timestamp}</div>
            </div>
        `;

        messagesContainer.appendChild(messageElement);

        // Scroll to bottom
        messagesContainer.scrollTop = messagesContainer.scrollHeight;

        // Add to conversation history
        this.conversationHistory.push({
            text,
            sender,
            timestamp: Date.now()
        });

        // Animate message
        messageElement.style.opacity = '0';
        messageElement.style.transform = 'translateY(20px)';
        setTimeout(() => {
            messageElement.style.transition = 'all 0.3s ease';
            messageElement.style.opacity = '1';
            messageElement.style.transform = 'translateY(0)';
        }, 50);
    }

    formatMessage(text) {
        // Format code blocks
        text = text.replace(/```(\w+)?\n([\s\S]*?)```/g, (match, lang, code) => {
            return `<pre class="vscode-code-block"><code class="language-${lang || 'text'}">${this.escapeHtml(code.trim())}</code></pre>`;
        });

        // Format inline code
        text = text.replace(/`([^`]+)`/g, '<code class="vscode-inline-code">$1</code>');

        // Format links
        text = text.replace(/https?:\/\/[^\s]+/g, '<a href="$&" target="_blank" class="vscode-link">$&</a>');

        // Format bullet points
        text = text.replace(/^• (.+)$/gm, '<span class="vscode-bullet">• $1</span>');

        // Format line breaks
        text = text.replace(/\n/g, '<br>');

        return text;
    }

    async generateResponse(message) {
        const lowerMessage = message.toLowerCase();

        // Analyze message intent and context
        const intent = this.analyzeIntent(lowerMessage);
        const context = this.findContext(lowerMessage);

        // Generate contextual response
        if (context) {
            return this.generateContextualResponse(intent, context, lowerMessage);
        } else {
            return this.generateGeneralResponse(lowerMessage);
        }
    }

    analyzeIntent(message) {
        const intents = {
            question: /^(what|how|why|when|where|which|can|could|would|should|is|are|do|does)/,
            request: /(show|give|provide|help|explain|tell|teach)/,
            greeting: /(hello|hi|hey|good morning|good afternoon)/,
            code: /(code|example|sample|snippet|implementation)/,
            comparison: /(vs|versus|compare|difference|better)/
        };

        for (const [intent, pattern] of Object.entries(intents)) {
            if (pattern.test(message)) {
                return intent;
            }
        }

        return 'general';
    }

    findContext(message) {
        for (const [key, data] of Object.entries(this.knowledgeBase)) {
            if (message.includes(key) || (typeof data === 'object' && data.description && message.includes(key))) {
                return { key, data };
            }
        }
        return null;
    }

    generateContextualResponse(intent, context, message) {
        const { key, data } = context;

        if (key === 'michael') {
            return this.generatePersonalResponse(message);
        }

        if (key === 'portfolio') {
            return this.generatePortfolioResponse(message);
        }

        // Technical topics
        let response = '';

        if (intent === 'question' && message.includes('what')) {
            response += `📚 **${key.charAt(0).toUpperCase() + key.slice(1)}**\n\n`;
            response += `${data.description || 'This is an important topic in data engineering.'}\n\n`;

            if (data.examples) {
                response += `**Key areas include:**\n`;
                data.examples.forEach(example => {
                    response += `• ${example}\n`;
                });
                response += '\n';
            }

            if (data.libraries) {
                response += `**Popular libraries/tools:**\n`;
                data.libraries.forEach(lib => {
                    response += `• ${lib}\n`;
                });
                response += '\n';
            }
        }

        if (intent === 'code' || message.includes('example') || message.includes('code')) {
            if (data.code_samples) {
                response += `💻 **Code Examples:**\n\n`;

                Object.entries(data.code_samples).forEach(([type, code]) => {
                    response += `**${type.replace('_', ' ').toUpperCase()}:**\n`;
                    response += `\`\`\`${type.includes('python') || type.includes('py') ? 'python' : 'javascript'}\n${code}\n\`\`\`\n\n`;
                });
            }
        }

        if (data.best_practices) {
            response += `✨ **Best Practices:**\n`;
            data.best_practices.forEach(practice => {
                response += `• ${practice}\n`;
            });
            response += '\n';
        }

        if (response) {
            response += `Want to see this in action? Try the interactive code playground!`;
        } else {
            response = this.generateGeneralResponse(message);
        }

        return response;
    }

    generatePersonalResponse(message) {
        const responses = [
            `👨‍💻 **About Michael John Peña**\n\n${this.knowledgeBase.michael.bio}\n\n**Areas of Expertise:**\n${this.knowledgeBase.michael.expertise.map(skill => `• ${skill}`).join('\n')}\n\n**Experience:** ${this.knowledgeBase.michael.experience}\n\nFeel free to explore the interactive portfolio to see these skills in action!`,

            `🚀 Michael is passionate about building scalable data solutions and loves working with cutting-edge technologies.\n\n**Current Focus Areas:**\n• Cloud-native data architectures\n• Real-time stream processing\n• API-first development\n• Machine learning in production\n\nThis portfolio itself is an example of his work - combining data engineering concepts with interactive web technologies!`,

            `💡 Michael believes in learning by doing, which is why this portfolio features:\n• Interactive code execution\n• Real-time data streaming demos\n• Hands-on challenges and achievements\n• AI-powered assistance (that's me!)\n\nWant to connect? You can reach out through LinkedIn or explore more of his work right here in this interactive environment!`
        ];

        return responses[Math.floor(Math.random() * responses.length)];
    }

    generatePortfolioResponse(message) {
        return `🌟 **Interactive Portfolio Features**\n\n${this.knowledgeBase.portfolio.description}\n\n**What makes it special:**\n${this.knowledgeBase.portfolio.features.map(feature => `• ${feature}`).join('\n')}\n\n**Technology Stack:**\n${this.knowledgeBase.portfolio.tech_stack.map(tech => `• ${tech}`).join('\n')}\n\nTry clicking on different files in the explorer, running code samples, or starting the data streaming dashboard to see these features in action!`;
    }

    generateGeneralResponse(message) {
        const responses = [
            `🤔 That's an interesting question! While I specialize in data engineering and cloud technologies, I'd be happy to help you explore related topics.\n\nTry asking me about:\n• Python data processing\n• Cloud platforms (AWS, Azure, GCP)\n• API development\n• Machine learning basics\n• Michael's experience and projects`,

            `💡 I'm here to help with data engineering questions! Could you be more specific about what you'd like to learn?\n\nSome popular topics I can assist with:\n• Building ETL pipelines\n• Working with Spark and big data\n• Cloud architecture patterns\n• API design best practices`,

            `🔍 I might need a bit more context to give you the best answer. Feel free to ask about:\n• Specific technologies you're working with\n• Code examples or implementations\n• Career advice in data engineering\n• How to get started with certain tools`
        ];

        return responses[Math.floor(Math.random() * responses.length)];
    }

    showTyping() {
        this.isTyping = true;
        const indicator = document.getElementById('typing-indicator');
        if (indicator) {
            indicator.style.display = 'flex';
        }
    }

    hideTyping() {
        this.isTyping = false;
        const indicator = document.getElementById('typing-indicator');
        if (indicator) {
            indicator.style.display = 'none';
        }
    }

    hideSuggestions() {
        const suggestions = document.getElementById('chat-suggestions');
        if (suggestions && this.conversationHistory.length > 0) {
            suggestions.style.display = 'none';
        }
    }

    clearConversation() {
        const messagesContainer = document.getElementById('chat-messages');
        if (messagesContainer) {
            // Keep only the welcome message
            const welcomeMessage = messagesContainer.querySelector('.vscode-welcome-message');
            messagesContainer.innerHTML = '';
            if (welcomeMessage) {
                messagesContainer.appendChild(welcomeMessage);
            }
        }

        this.conversationHistory = [];
        this.saveConversation();

        // Show suggestions again
        const suggestions = document.getElementById('chat-suggestions');
        if (suggestions) {
            suggestions.style.display = 'flex';
        }
    }

    saveConversation() {
        // Keep only last 50 messages for storage efficiency
        const recentHistory = this.conversationHistory.slice(-50);
        localStorage.setItem('ai-conversation-history', JSON.stringify(recentHistory));
    }

    loadConversationHistory() {
        // Load and display previous conversation
        this.conversationHistory.forEach(msg => {
            if (msg.sender && msg.text) {
                this.addMessage(msg.text, msg.sender);
            }
        });

        if (this.conversationHistory.length > 0) {
            this.hideSuggestions();
        }
    }

    // Public API
    showAssistant() {
        const assistant = document.getElementById('ai-assistant');
        if (assistant) {
            // Hide other content
            document.querySelectorAll('.vscode-editor-content > *').forEach(el => {
                if (el.id !== 'ai-assistant') {
                    el.style.display = 'none';
                }
            });

            assistant.style.display = 'flex';
            this.isActive = true;

            // Focus input
            setTimeout(() => {
                const input = document.getElementById('chat-input');
                if (input) input.focus();
            }, 100);
        }
    }

    hideAssistant() {
        const assistant = document.getElementById('ai-assistant');
        if (assistant) {
            assistant.style.display = 'none';
            this.isActive = false;

            // Show other content
            document.querySelectorAll('.vscode-editor-content > *').forEach(el => {
                if (el.id !== 'ai-assistant') {
                    el.style.display = '';
                }
            });
        }
    }

    // Utility functions
    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}

// Global instance
window.aiAssistant = null;

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        window.aiAssistant = new AIAssistant();
        console.log('🤖 AI Assistant initialized!');
    }, 700);
});