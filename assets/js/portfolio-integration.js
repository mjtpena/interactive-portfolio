/**
 * Portfolio Integration Manager
 * Coordinates all interactive features and provides seamless navigation
 * Created for Michael John Peña's Interactive Portfolio
 */

class PortfolioIntegration {
    constructor() {
        this.features = {
            vscodeEnhanced: null,
            dataStreamDashboard: null,
            aiAssistant: null,
            codingPlayground: null
        };

        this.currentView = 'home';
        this.userSession = this.initializeSession();
        this.navigationHistory = [];
        this.collaborationHub = new Map();

        this.initializeIntegration();
    }

    initializeSession() {
        return {
            userId: this.generateUserId(),
            sessionStart: Date.now(),
            visitCount: parseInt(localStorage.getItem('portfolio-visits') || '0') + 1,
            preferences: JSON.parse(localStorage.getItem('portfolio-preferences') || '{}'),
            achievements: new Set(JSON.parse(localStorage.getItem('portfolio-achievements') || '[]')),
            totalPoints: parseInt(localStorage.getItem('portfolio-total-points') || '0'),
            lastVisit: localStorage.getItem('portfolio-last-visit')
        };
    }

    generateUserId() {
        let userId = localStorage.getItem('portfolio-user-id');
        if (!userId) {
            userId = 'user_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
            localStorage.setItem('portfolio-user-id', userId);
        }
        return userId;
    }

    initializeIntegration() {
        this.setupGlobalNavigation();
        this.setupFeatureIntegration();
        this.setupAnalytics();
        this.setupKeyboardShortcuts();
        this.initializeOnboarding();

        // Save session info
        localStorage.setItem('portfolio-visits', this.userSession.visitCount.toString());
        localStorage.setItem('portfolio-last-visit', Date.now().toString());

        console.log('🎯 Portfolio Integration initialized!');
        console.log('👤 User ID:', this.userSession.userId);
        console.log('🔄 Visit #', this.userSession.visitCount);
    }

    setupGlobalNavigation() {
        // Create navigation overlay
        const navOverlay = document.createElement('div');
        navOverlay.className = 'portfolio-nav-overlay';
        navOverlay.innerHTML = `
            <div class="portfolio-nav-menu">
                <div class="portfolio-nav-header">
                    <h3>🚀 Interactive Features</h3>
                    <button class="portfolio-nav-close" id="nav-close">
                        <i class="codicon codicon-close"></i>
                    </button>
                </div>
                <div class="portfolio-nav-items">
                    <div class="portfolio-nav-item" data-feature="home">
                        <i class="codicon codicon-home"></i>
                        <div class="portfolio-nav-item-content">
                            <div class="portfolio-nav-item-title">Portfolio Home</div>
                            <div class="portfolio-nav-item-desc">Main README with profile info</div>
                        </div>
                    </div>
                    <div class="portfolio-nav-item" data-feature="dashboard">
                        <i class="codicon codicon-pulse"></i>
                        <div class="portfolio-nav-item-content">
                            <div class="portfolio-nav-item-title">Data Streaming Dashboard</div>
                            <div class="portfolio-nav-item-desc">Real-time data processing visualization</div>
                        </div>
                    </div>
                    <div class="portfolio-nav-item" data-feature="playground">
                        <i class="codicon codicon-code"></i>
                        <div class="portfolio-nav-item-content">
                            <div class="portfolio-nav-item-title">Coding Playground</div>
                            <div class="portfolio-nav-item-desc">Interactive challenges and code execution</div>
                        </div>
                    </div>
                    <div class="portfolio-nav-item" data-feature="assistant">
                        <i class="codicon codicon-robot"></i>
                        <div class="portfolio-nav-item-content">
                            <div class="portfolio-nav-item-title">AI Assistant</div>
                            <div class="portfolio-nav-item-desc">Data engineering Q&A and help</div>
                        </div>
                    </div>
                </div>
                <div class="portfolio-nav-footer">
                    <div class="portfolio-session-info">
                        <div class="portfolio-session-stat">
                            <span class="portfolio-stat-value">${this.userSession.visitCount}</span>
                            <span class="portfolio-stat-label">Visits</span>
                        </div>
                        <div class="portfolio-session-stat">
                            <span class="portfolio-stat-value">${this.userSession.achievements.size}</span>
                            <span class="portfolio-stat-label">Achievements</span>
                        </div>
                        <div class="portfolio-session-stat">
                            <span class="portfolio-stat-value">${this.userSession.totalPoints}</span>
                            <span class="portfolio-stat-label">Points</span>
                        </div>
                    </div>
                </div>
            </div>
        `;

        document.body.appendChild(navOverlay);

        // Add event listeners
        document.getElementById('nav-close')?.addEventListener('click', () => {
            this.hideNavigation();
        });

        navOverlay.addEventListener('click', (e) => {
            if (e.target === navOverlay) {
                this.hideNavigation();
            }
        });

        document.querySelectorAll('.portfolio-nav-item').forEach(item => {
            item.addEventListener('click', () => {
                const feature = item.dataset.feature;
                this.navigateToFeature(feature);
                this.hideNavigation();
            });
        });

        // Add navigation trigger button
        this.addNavigationTrigger();
    }

    addNavigationTrigger() {
        const triggerButton = document.createElement('div');
        triggerButton.className = 'portfolio-nav-trigger';
        triggerButton.innerHTML = `
            <button class="portfolio-nav-btn" id="nav-trigger" title="Open Feature Navigation (Ctrl+Space)">
                <i class="codicon codicon-menu"></i>
            </button>
        `;

        document.body.appendChild(triggerButton);

        document.getElementById('nav-trigger')?.addEventListener('click', () => {
            this.showNavigation();
        });
    }

    showNavigation() {
        const overlay = document.querySelector('.portfolio-nav-overlay');
        if (overlay) {
            overlay.style.display = 'flex';
            setTimeout(() => overlay.classList.add('active'), 10);
        }
    }

    hideNavigation() {
        const overlay = document.querySelector('.portfolio-nav-overlay');
        if (overlay) {
            overlay.classList.remove('active');
            setTimeout(() => overlay.style.display = 'none', 300);
        }
    }

    setupFeatureIntegration() {
        // Wait for all features to initialize
        const checkFeatures = () => {
            this.features.vscodeEnhanced = window.vscodeEnhanced;
            this.features.dataStreamDashboard = window.dataStreamDashboard;
            this.features.aiAssistant = window.aiAssistant;
            this.features.codingPlayground = window.codingPlayground;

            if (this.allFeaturesLoaded()) {
                this.setupCrossFeatureIntegration();
            } else {
                setTimeout(checkFeatures, 500);
            }
        };

        setTimeout(checkFeatures, 1000);
    }

    allFeaturesLoaded() {
        return Object.values(this.features).every(feature => feature !== null);
    }

    setupCrossFeatureIntegration() {
        console.log('🔗 Setting up cross-feature integration...');

        // Integrate achievement system across all features
        this.unifyAchievementSystem();

        // Setup feature transitions
        this.setupFeatureTransitions();

        // Setup shared data context
        this.setupSharedContext();

        console.log('✅ Cross-feature integration complete!');
    }

    unifyAchievementSystem() {
        // Override individual achievement systems to use unified system
        const originalUnlock = this.features.vscodeEnhanced?.unlockAchievement?.bind(this.features.vscodeEnhanced);

        if (this.features.vscodeEnhanced) {
            this.features.vscodeEnhanced.unlockAchievement = (achievementId) => {
                this.unlockGlobalAchievement(achievementId);
                if (originalUnlock) originalUnlock(achievementId);
            };
        }
    }

    unlockGlobalAchievement(achievementId) {
        if (this.userSession.achievements.has(achievementId)) return;

        this.userSession.achievements.add(achievementId);

        // Award points based on achievement
        const points = this.getAchievementPoints(achievementId);
        this.userSession.totalPoints += points;

        // Save progress
        this.saveUserProgress();

        // Show global achievement notification
        this.showGlobalAchievementNotification(achievementId, points);

        // Update navigation stats
        this.updateNavigationStats();
    }

    getAchievementPoints(achievementId) {
        const pointValues = {
            'first_visit': 5,
            'code_runner': 10,
            'data_explorer': 15,
            'api_master': 20,
            'challenge_solver': 25,
            'ai_master': 15,
            'collaborator': 30,
            'explorer': 10,
            'completionist': 50
        };

        return pointValues[achievementId] || 5;
    }

    showGlobalAchievementNotification(achievementId, points) {
        const notification = document.createElement('div');
        notification.className = 'portfolio-achievement-notification';
        notification.innerHTML = `
            <div class="portfolio-achievement-content">
                <div class="portfolio-achievement-icon">🏆</div>
                <div class="portfolio-achievement-text">
                    <div class="portfolio-achievement-title">Global Achievement Unlocked!</div>
                    <div class="portfolio-achievement-name">${achievementId.replace('_', ' ').toUpperCase()}</div>
                    <div class="portfolio-achievement-points">+${points} points</div>
                </div>
            </div>
        `;

        document.body.appendChild(notification);

        // Animate
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.5s ease-in forwards';
            setTimeout(() => notification.remove(), 500);
        }, 4000);
    }

    setupFeatureTransitions() {
        // Setup smooth transitions between features
        this.transitionOverlay = document.createElement('div');
        this.transitionOverlay.className = 'portfolio-transition-overlay';
        this.transitionOverlay.innerHTML = `
            <div class="portfolio-transition-content">
                <div class="portfolio-loading-spinner"></div>
                <div class="portfolio-transition-text" id="transition-text">Loading feature...</div>
            </div>
        `;
        document.body.appendChild(this.transitionOverlay);
    }

    async navigateToFeature(featureName) {
        console.log(`🔄 Navigating to: ${featureName}`);

        // Record navigation
        this.navigationHistory.push({
            from: this.currentView,
            to: featureName,
            timestamp: Date.now()
        });

        // Show transition
        await this.showTransition(featureName);

        // Hide all features first
        this.hideAllFeatures();

        // Show target feature
        switch (featureName) {
            case 'dashboard':
                if (this.features.dataStreamDashboard) {
                    this.features.dataStreamDashboard.showDashboard();
                }
                break;
            case 'playground':
                if (this.features.codingPlayground) {
                    this.features.codingPlayground.showPlayground();
                }
                break;
            case 'assistant':
                if (this.features.aiAssistant) {
                    this.features.aiAssistant.showAssistant();
                }
                break;
            case 'home':
            default:
                // Show default home content
                this.showHomeContent();
                break;
        }

        this.currentView = featureName;

        // Hide transition
        await this.hideTransition();

        // Track feature usage
        this.trackFeatureUsage(featureName);
    }

    async showTransition(featureName) {
        const overlay = this.transitionOverlay;
        const textEl = document.getElementById('transition-text');

        const messages = {
            'dashboard': 'Loading real-time data streams...',
            'playground': 'Initializing coding environment...',
            'assistant': 'Starting AI assistant...',
            'home': 'Returning to portfolio home...'
        };

        if (textEl) textEl.textContent = messages[featureName] || 'Loading...';

        overlay.style.display = 'flex';
        await this.delay(100);
        overlay.classList.add('active');
        await this.delay(800);
    }

    async hideTransition() {
        const overlay = this.transitionOverlay;
        overlay.classList.remove('active');
        await this.delay(300);
        overlay.style.display = 'none';
    }

    hideAllFeatures() {
        // Hide all interactive features
        if (this.features.dataStreamDashboard) {
            this.features.dataStreamDashboard.hideDashboard();
        }
        if (this.features.codingPlayground) {
            this.features.codingPlayground.hidePlayground();
        }
        if (this.features.aiAssistant) {
            this.features.aiAssistant.hideAssistant();
        }
    }

    showHomeContent() {
        // Show the main content (README style)
        document.querySelectorAll('.vscode-editor-content > *').forEach(el => {
            if (!el.id || !el.id.includes('dashboard') && !el.id.includes('playground') && !el.id.includes('assistant')) {
                el.style.display = '';
            }
        });
    }

    setupSharedContext() {
        // Create shared context for cross-feature communication
        window.portfolioContext = {
            user: this.userSession,
            features: this.features,
            navigate: this.navigateToFeature.bind(this),
            achievement: this.unlockGlobalAchievement.bind(this),
            analytics: this.trackEvent.bind(this)
        };
    }

    setupKeyboardShortcuts() {
        document.addEventListener('keydown', (e) => {
            // Ctrl+Space - Open navigation
            if (e.ctrlKey && e.code === 'Space') {
                e.preventDefault();
                this.showNavigation();
            }

            // Ctrl+1,2,3,4 - Quick feature navigation
            if (e.ctrlKey && e.code >= 'Digit1' && e.code <= 'Digit4') {
                e.preventDefault();
                const features = ['home', 'dashboard', 'playground', 'assistant'];
                const featureIndex = parseInt(e.code.replace('Digit', '')) - 1;
                if (features[featureIndex]) {
                    this.navigateToFeature(features[featureIndex]);
                }
            }

            // Escape - Close current overlay/modal
            if (e.code === 'Escape') {
                this.handleEscapeKey();
            }
        });
    }

    handleEscapeKey() {
        // Close navigation if open
        const navOverlay = document.querySelector('.portfolio-nav-overlay.active');
        if (navOverlay) {
            this.hideNavigation();
            return;
        }

        // Close other modals/overlays
        const modals = document.querySelectorAll('.vscode-achievement-modal, .portfolio-help-modal');
        modals.forEach(modal => {
            if (modal.style.display !== 'none') {
                modal.style.display = 'none';
            }
        });
    }

    initializeOnboarding() {
        // Check if this is first visit
        if (this.userSession.visitCount === 1) {
            setTimeout(() => {
                this.startOnboarding();
            }, 2000);
        }
    }

    startOnboarding() {
        const onboarding = document.createElement('div');
        onboarding.className = 'portfolio-onboarding-overlay';
        onboarding.innerHTML = `
            <div class="portfolio-onboarding-content">
                <div class="portfolio-onboarding-header">
                    <h2>Welcome to Michael's Interactive Portfolio! 🎉</h2>
                    <p>This isn't just a website - it's a fully interactive data engineering experience.</p>
                </div>
                <div class="portfolio-onboarding-features">
                    <div class="portfolio-onboarding-feature">
                        <div class="portfolio-onboarding-feature-icon">📊</div>
                        <h3>Real-time Data Dashboard</h3>
                        <p>Watch live data streams and processing in action</p>
                    </div>
                    <div class="portfolio-onboarding-feature">
                        <div class="portfolio-onboarding-feature-icon">💻</div>
                        <h3>Interactive Coding Playground</h3>
                        <p>Solve challenges, run code, and learn by doing</p>
                    </div>
                    <div class="portfolio-onboarding-feature">
                        <div class="portfolio-onboarding-feature-icon">🤖</div>
                        <h3>AI Assistant</h3>
                        <p>Get help with data engineering questions and concepts</p>
                    </div>
                    <div class="portfolio-onboarding-feature">
                        <div class="portfolio-onboarding-feature-icon">🏆</div>
                        <h3>Achievements & Progress</h3>
                        <p>Earn points and unlock achievements as you explore</p>
                    </div>
                </div>
                <div class="portfolio-onboarding-actions">
                    <button class="portfolio-onboarding-btn primary" id="start-tour">
                        Start Interactive Tour
                    </button>
                    <button class="portfolio-onboarding-btn secondary" id="explore-freely">
                        Explore Freely
                    </button>
                </div>
                <div class="portfolio-onboarding-tips">
                    💡 <strong>Tip:</strong> Press <kbd>Ctrl</kbd> + <kbd>Space</kbd> anytime to open the feature navigation menu
                </div>
            </div>
        `;

        document.body.appendChild(onboarding);

        // Event listeners
        document.getElementById('start-tour')?.addEventListener('click', () => {
            onboarding.remove();
            this.startInteractiveTour();
        });

        document.getElementById('explore-freely')?.addEventListener('click', () => {
            onboarding.remove();
            this.unlockGlobalAchievement('explorer');
        });
    }

    startInteractiveTour() {
        console.log('🎯 Starting interactive tour...');
        this.unlockGlobalAchievement('first_visit');

        // Tour sequence
        const tourSteps = [
            { feature: 'dashboard', duration: 5000, message: 'This is the real-time data dashboard. Watch the metrics update!' },
            { feature: 'playground', duration: 5000, message: 'Try solving a coding challenge in the interactive playground!' },
            { feature: 'assistant', duration: 5000, message: 'Ask the AI assistant any data engineering question!' },
            { feature: 'home', duration: 2000, message: 'Welcome back to the main portfolio. Happy exploring!' }
        ];

        this.runTour(tourSteps);
    }

    async runTour(steps) {
        for (let i = 0; i < steps.length; i++) {
            const step = steps[i];

            // Show tour message
            this.showTourMessage(step.message, i + 1, steps.length);

            // Navigate to feature
            await this.navigateToFeature(step.feature);

            // Wait for step duration
            await this.delay(step.duration);

            // Hide tour message
            this.hideTourMessage();
        }

        this.unlockGlobalAchievement('completionist');
    }

    showTourMessage(message, step, total) {
        let tourMessage = document.querySelector('.portfolio-tour-message');
        if (!tourMessage) {
            tourMessage = document.createElement('div');
            tourMessage.className = 'portfolio-tour-message';
            document.body.appendChild(tourMessage);
        }

        tourMessage.innerHTML = `
            <div class="portfolio-tour-content">
                <div class="portfolio-tour-step">Step ${step} of ${total}</div>
                <div class="portfolio-tour-text">${message}</div>
                <div class="portfolio-tour-progress">
                    <div class="portfolio-tour-progress-bar" style="width: ${(step / total) * 100}%"></div>
                </div>
            </div>
        `;

        tourMessage.style.display = 'block';
    }

    hideTourMessage() {
        const tourMessage = document.querySelector('.portfolio-tour-message');
        if (tourMessage) {
            tourMessage.style.display = 'none';
        }
    }

    setupAnalytics() {
        // Simple analytics tracking
        this.analytics = {
            pageViews: {},
            featureUsage: {},
            sessionDuration: 0,
            achievements: [],
            codeExecutions: 0
        };

        // Track session duration
        this.sessionStartTime = Date.now();
        setInterval(() => {
            this.analytics.sessionDuration = Date.now() - this.sessionStartTime;
        }, 1000);

        // Track page unload
        window.addEventListener('beforeunload', () => {
            this.saveAnalytics();
        });
    }

    trackEvent(event, data = {}) {
        console.log(`📊 Analytics: ${event}`, data);

        // Track in analytics object
        if (!this.analytics[event]) {
            this.analytics[event] = [];
        }

        this.analytics[event].push({
            timestamp: Date.now(),
            data: data
        });
    }

    trackFeatureUsage(featureName) {
        if (!this.analytics.featureUsage[featureName]) {
            this.analytics.featureUsage[featureName] = 0;
        }
        this.analytics.featureUsage[featureName]++;

        this.trackEvent('feature_navigation', { feature: featureName });
    }

    saveUserProgress() {
        localStorage.setItem('portfolio-achievements', JSON.stringify([...this.userSession.achievements]));
        localStorage.setItem('portfolio-total-points', this.userSession.totalPoints.toString());
        localStorage.setItem('portfolio-preferences', JSON.stringify(this.userSession.preferences));
    }

    saveAnalytics() {
        // Save analytics to localStorage (in a real app, this would go to a server)
        const analyticsData = {
            ...this.analytics,
            sessionEnd: Date.now(),
            userId: this.userSession.userId
        };

        localStorage.setItem('portfolio-analytics', JSON.stringify(analyticsData));
    }

    updateNavigationStats() {
        // Update stats in navigation menu
        const statElements = document.querySelectorAll('.portfolio-stat-value');
        if (statElements.length >= 3) {
            statElements[0].textContent = this.userSession.visitCount;
            statElements[1].textContent = this.userSession.achievements.size;
            statElements[2].textContent = this.userSession.totalPoints;
        }
    }

    // Utility functions
    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    // Public API for other features
    getUser() {
        return this.userSession;
    }

    getCurrentView() {
        return this.currentView;
    }

    getNavigationHistory() {
        return this.navigationHistory;
    }

    addCustomAchievement(id, points = 10) {
        this.unlockGlobalAchievement(id, points);
    }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        window.portfolioIntegration = new PortfolioIntegration();
    }, 1200);
});