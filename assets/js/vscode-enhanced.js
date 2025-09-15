/**
 * Enhanced VS Code Interface with Advanced Features
 * Includes: File Explorer, Working Tabs, Search, Terminal, Extensions
 * Created for Michael John Peña's Interactive Portfolio
 */

class VSCodeEnhanced {
    constructor() {
        this.tabs = new Map();
        this.activeTab = null;
        this.fileSystem = new Map();
        this.searchIndex = new Map();
        this.userProgress = JSON.parse(localStorage.getItem('vscode-portfolio-progress') || '{}');
        this.achievements = new Set(JSON.parse(localStorage.getItem('vscode-achievements') || '[]'));

        this.initializeFileSystem();
        this.initializeUI();
        this.initializeEventListeners();
        this.loadUserProgress();
    }

    initializeFileSystem() {
        // Create a virtual file system representing the portfolio
        this.fileSystem.set('README.md', {
            type: 'file',
            content: `# Michael John Peña - Interactive Portfolio\n\nWelcome to my interactive data engineering playground!\n\n## Features\n- 🚀 Interactive coding playground\n- 📊 Live data streams\n- 🎮 Gamified learning\n- 🤖 AI assistant\n- 👥 Collaborative features\n\nStart exploring!`,
            language: 'markdown'
        });

        this.fileSystem.set('src/', {
            type: 'directory',
            children: ['data-pipeline.py', 'api-client.js', 'spark-demo.py', 'cloud-functions.py']
        });

        this.fileSystem.set('src/data-pipeline.py', {
            type: 'file',
            content: `# Interactive Data Pipeline Demo
import pandas as pd
import numpy as np
from datetime import datetime

class DataPipeline:
    def __init__(self):
        self.data = None
        self.transformations = []

    def load_sample_data(self):
        """Load sample e-commerce data for demonstration"""
        np.random.seed(42)
        data = {
            'user_id': range(1000),
            'purchase_amount': np.random.normal(50, 20, 1000),
            'category': np.random.choice(['electronics', 'clothing', 'books'], 1000),
            'timestamp': pd.date_range('2023-01-01', periods=1000, freq='1H')
        }
        self.data = pd.DataFrame(data)
        return self.data

    def transform_data(self, operation):
        """Apply transformations - try: 'aggregate', 'filter', 'enrich'"""
        if operation == 'aggregate':
            result = self.data.groupby('category')['purchase_amount'].agg(['mean', 'sum', 'count'])
            print("📊 Aggregation Results:")
            print(result)
            return result
        elif operation == 'filter':
            result = self.data[self.data['purchase_amount'] > 70]
            print(f"🔍 Filtered {len(result)} high-value purchases")
            return result
        elif operation == 'enrich':
            self.data['purchase_hour'] = self.data['timestamp'].dt.hour
            self.data['is_weekend'] = self.data['timestamp'].dt.dayofweek >= 5
            print("✨ Data enriched with temporal features")
            return self.data

# Try it yourself!
pipeline = DataPipeline()
data = pipeline.load_sample_data()
print("📈 Sample data loaded! Try: pipeline.transform_data('aggregate')")
`,
            language: 'python',
            executable: true
        });

        this.fileSystem.set('src/api-client.js', {
            type: 'file',
            content: `/**
 * Interactive API Client Demo
 * Demonstrates real-time data fetching and processing
 */

class APIClient {
    constructor() {
        this.baseURL = 'https://jsonplaceholder.typicode.com';
        this.cache = new Map();
    }

    async fetchUserData(userId = 1) {
        try {
            console.log('🔄 Fetching user data...');
            const response = await fetch(\`\${this.baseURL}/users/\${userId}\`);
            const userData = await response.json();

            console.log('✅ User data received:', userData);
            this.cache.set(\`user_\${userId}\`, userData);

            return this.enrichUserData(userData);
        } catch (error) {
            console.error('❌ API Error:', error);
            return null;
        }
    }

    enrichUserData(user) {
        return {
            ...user,
            profile_strength: this.calculateProfileStrength(user),
            location_coordinates: this.parseGeoLocation(user.address?.geo),
            social_score: Math.random() * 100 // Simulated metric
        };
    }

    calculateProfileStrength(user) {
        let score = 0;
        if (user.name) score += 20;
        if (user.email) score += 20;
        if (user.phone) score += 15;
        if (user.website) score += 15;
        if (user.company?.name) score += 30;
        return score;
    }

    parseGeoLocation(geo) {
        if (!geo) return null;
        return {
            lat: parseFloat(geo.lat),
            lng: parseFloat(geo.lng)
        };
    }

    // Interactive demo function
    async runDemo() {
        console.log('🚀 Starting API Demo...');
        const users = await Promise.all([1, 2, 3].map(id => this.fetchUserData(id)));

        console.log('📊 Processing results...');
        const analytics = {
            total_users: users.length,
            avg_profile_strength: users.reduce((sum, user) => sum + (user?.profile_strength || 0), 0) / users.length,
            companies: [...new Set(users.map(u => u?.company?.name).filter(Boolean))]
        };

        console.log('📈 Analytics Results:', analytics);
        return analytics;
    }
}

// Try it: const client = new APIClient(); client.runDemo();
`,
            language: 'javascript',
            executable: true
        });

        this.fileSystem.set('challenges/', {
            type: 'directory',
            children: ['beginner.md', 'intermediate.md', 'advanced.md']
        });

        this.fileSystem.set('achievements.json', {
            type: 'file',
            content: JSON.stringify({
                achievements: [
                    { id: 'first_visit', name: 'Welcome Aboard!', description: 'Visited the portfolio for the first time', icon: '🎉' },
                    { id: 'code_runner', name: 'Code Runner', description: 'Executed first code snippet', icon: '⚡' },
                    { id: 'data_explorer', name: 'Data Explorer', description: 'Completed a data transformation', icon: '📊' },
                    { id: 'api_master', name: 'API Master', description: 'Successfully called 5+ APIs', icon: '🔌' },
                    { id: 'challenge_solver', name: 'Challenge Solver', description: 'Completed first coding challenge', icon: '🧩' },
                    { id: 'collaborator', name: 'Team Player', description: 'Shared code with the community', icon: '👥' }
                ]
            }, null, 2),
            language: 'json'
        });

        // Build search index
        this.buildSearchIndex();
    }

    buildSearchIndex() {
        for (let [path, file] of this.fileSystem) {
            if (file.type === 'file' && file.content) {
                const words = file.content.toLowerCase().split(/\W+/);
                words.forEach(word => {
                    if (word.length > 2) {
                        if (!this.searchIndex.has(word)) {
                            this.searchIndex.set(word, new Set());
                        }
                        this.searchIndex.get(word).add(path);
                    }
                });
            }
        }
    }

    initializeUI() {
        this.createFileExplorer();
        this.createTabSystem();
        this.createSearchInterface();
        this.createTerminal();
        this.createExtensionsPanel();
        this.createAchievementsDisplay();
    }

    createFileExplorer() {
        const explorer = document.querySelector('.vscode-file-explorer');
        if (!explorer) return;

        let explorerHTML = `
            <div class="vscode-explorer-header">
                <span>EXPLORER</span>
                <div class="vscode-explorer-actions">
                    <i class="codicon codicon-new-file" title="New File"></i>
                    <i class="codicon codicon-new-folder" title="New Folder"></i>
                    <i class="codicon codicon-refresh" title="Refresh"></i>
                </div>
            </div>
            <div class="vscode-file-tree">
        `;

        for (let [path, file] of this.fileSystem) {
            if (!path.includes('/')) { // Root level items
                const icon = file.type === 'directory' ? 'codicon-folder' : this.getFileIcon(path);
                const hasChildren = file.type === 'directory' && file.children?.length > 0;

                explorerHTML += `
                    <div class="vscode-file-item ${file.type}" data-path="${path}" ${hasChildren ? 'data-expandable="true"' : ''}>
                        <i class="codicon ${hasChildren ? 'codicon-chevron-right' : ''} vscode-expand-icon"></i>
                        <i class="codicon ${icon} vscode-file-icon"></i>
                        <span class="vscode-file-name">${path}</span>
                    </div>
                `;

                if (file.type === 'directory' && file.children) {
                    explorerHTML += `<div class="vscode-directory-children" data-parent="${path}" style="display: none;">`;
                    file.children.forEach(child => {
                        const childPath = `${path}${child}`;
                        const childIcon = this.getFileIcon(child);
                        explorerHTML += `
                            <div class="vscode-file-item file" data-path="${childPath}" style="padding-left: 20px;">
                                <i class="codicon ${childIcon} vscode-file-icon"></i>
                                <span class="vscode-file-name">${child}</span>
                            </div>
                        `;
                    });
                    explorerHTML += `</div>`;
                }
            }
        }

        explorerHTML += `</div>`;
        explorer.innerHTML = explorerHTML;
    }

    getFileIcon(filename) {
        const ext = filename.split('.').pop()?.toLowerCase();
        const iconMap = {
            'py': 'codicon-file-code',
            'js': 'codicon-file-code',
            'md': 'codicon-markdown',
            'json': 'codicon-json',
            'yml': 'codicon-gear',
            'yaml': 'codicon-gear',
            'txt': 'codicon-file-text',
            'csv': 'codicon-graph',
            'sql': 'codicon-database'
        };
        return iconMap[ext] || 'codicon-file';
    }

    createTabSystem() {
        const tabContainer = document.querySelector('.vscode-editor-tabs');
        if (!tabContainer) return;

        tabContainer.innerHTML = `
            <div class="vscode-tab-list" id="vscode-tab-list"></div>
            <div class="vscode-tab-actions">
                <i class="codicon codicon-split-horizontal" title="Split Editor"></i>
                <i class="codicon codicon-more" title="More Actions"></i>
            </div>
        `;
    }

    createSearchInterface() {
        const sidebar = document.querySelector('.vscode-sidebar');
        if (!sidebar) return;

        const searchPanel = document.createElement('div');
        searchPanel.className = 'vscode-search-panel';
        searchPanel.style.display = 'none';
        searchPanel.innerHTML = `
            <div class="vscode-search-header">
                <span>SEARCH</span>
            </div>
            <div class="vscode-search-input-container">
                <input type="text" class="vscode-search-input" placeholder="Search files..." id="vscode-search-input">
                <div class="vscode-search-actions">
                    <i class="codicon codicon-case-sensitive" title="Match Case"></i>
                    <i class="codicon codicon-whole-word" title="Match Whole Word"></i>
                    <i class="codicon codicon-regex" title="Use Regular Expression"></i>
                </div>
            </div>
            <div class="vscode-search-results" id="vscode-search-results"></div>
        `;
        sidebar.appendChild(searchPanel);
    }

    createTerminal() {
        const terminalContainer = document.querySelector('.vscode-terminal');
        if (!terminalContainer) return;

        terminalContainer.innerHTML = `
            <div class="vscode-terminal-header">
                <div class="vscode-terminal-tabs">
                    <div class="vscode-terminal-tab active">
                        <i class="codicon codicon-terminal"></i>
                        <span>Terminal</span>
                        <i class="codicon codicon-close vscode-terminal-close"></i>
                    </div>
                    <div class="vscode-terminal-tab">
                        <i class="codicon codicon-output"></i>
                        <span>Output</span>
                    </div>
                </div>
                <div class="vscode-terminal-actions">
                    <i class="codicon codicon-add" title="New Terminal"></i>
                    <i class="codicon codicon-split-horizontal" title="Split Terminal"></i>
                    <i class="codicon codicon-trash" title="Kill Terminal"></i>
                </div>
            </div>
            <div class="vscode-terminal-content">
                <div class="vscode-terminal-output" id="terminal-output"></div>
                <div class="vscode-terminal-input-line">
                    <span class="vscode-terminal-prompt">portfolio@datachain:~$</span>
                    <input type="text" class="vscode-terminal-input" id="terminal-input" placeholder="Type 'help' for available commands">
                </div>
            </div>
        `;

        this.initializeTerminal();
    }

    createExtensionsPanel() {
        const sidebar = document.querySelector('.vscode-sidebar');
        if (!sidebar) return;

        const extensionsPanel = document.createElement('div');
        extensionsPanel.className = 'vscode-extensions-panel';
        extensionsPanel.style.display = 'none';
        extensionsPanel.innerHTML = `
            <div class="vscode-extensions-header">
                <span>EXTENSIONS</span>
            </div>
            <div class="vscode-extensions-list">
                <div class="vscode-extension-item enabled">
                    <i class="codicon codicon-code vscode-extension-icon"></i>
                    <div class="vscode-extension-info">
                        <div class="vscode-extension-name">Python Data Tools</div>
                        <div class="vscode-extension-description">Interactive Python execution with pandas, numpy</div>
                    </div>
                    <button class="vscode-extension-toggle">Enabled</button>
                </div>
                <div class="vscode-extension-item enabled">
                    <i class="codicon codicon-server vscode-extension-icon"></i>
                    <div class="vscode-extension-info">
                        <div class="vscode-extension-name">API Explorer</div>
                        <div class="vscode-extension-description">Live API testing and data visualization</div>
                    </div>
                    <button class="vscode-extension-toggle">Enabled</button>
                </div>
                <div class="vscode-extension-item enabled">
                    <i class="codicon codicon-game vscode-extension-icon"></i>
                    <div class="vscode-extension-info">
                        <div class="vscode-extension-name">Coding Challenges</div>
                        <div class="vscode-extension-description">Gamified learning with achievements</div>
                    </div>
                    <button class="vscode-extension-toggle">Enabled</button>
                </div>
                <div class="vscode-extension-item">
                    <i class="codicon codicon-robot vscode-extension-icon"></i>
                    <div class="vscode-extension-info">
                        <div class="vscode-extension-name">AI Assistant</div>
                        <div class="vscode-extension-description">ChatGPT-powered coding assistant</div>
                    </div>
                    <button class="vscode-extension-toggle">Install</button>
                </div>
            </div>
        `;
        sidebar.appendChild(extensionsPanel);
    }

    createAchievementsDisplay() {
        const statusBar = document.querySelector('.vscode-status-bar');
        if (!statusBar) return;

        const achievementIndicator = document.createElement('div');
        achievementIndicator.className = 'vscode-achievements-indicator';
        achievementIndicator.innerHTML = `
            <i class="codicon codicon-trophy"></i>
            <span id="achievement-count">${this.achievements.size}</span>
        `;
        statusBar.appendChild(achievementIndicator);

        // Achievement modal
        const modal = document.createElement('div');
        modal.className = 'vscode-achievement-modal';
        modal.style.display = 'none';
        modal.innerHTML = `
            <div class="vscode-achievement-content">
                <div class="vscode-achievement-header">
                    <h3>🏆 Achievements Unlocked</h3>
                    <i class="codicon codicon-close vscode-modal-close"></i>
                </div>
                <div class="vscode-achievement-list" id="achievement-list"></div>
            </div>
        `;
        document.body.appendChild(modal);
    }

    initializeEventListeners() {
        // File explorer clicks
        document.addEventListener('click', (e) => {
            if (e.target.closest('.vscode-file-item')) {
                const fileItem = e.target.closest('.vscode-file-item');
                const path = fileItem.dataset.path;

                if (fileItem.dataset.expandable === 'true') {
                    this.toggleDirectory(path);
                } else if (this.fileSystem.has(path) && this.fileSystem.get(path).type === 'file') {
                    this.openTab(path);
                    this.unlockAchievement('first_visit');
                }
            }

            // Activity bar clicks
            if (e.target.closest('[data-activity]')) {
                const activity = e.target.closest('[data-activity]').dataset.activity;
                this.switchActivity(activity);
            }

            // Tab clicks
            if (e.target.closest('.vscode-tab')) {
                const tabId = e.target.closest('.vscode-tab').dataset.tabId;
                if (tabId) this.switchTab(tabId);
            }

            // Achievement indicator click
            if (e.target.closest('.vscode-achievements-indicator')) {
                this.showAchievements();
            }

            // Modal close
            if (e.target.closest('.vscode-modal-close')) {
                e.target.closest('.vscode-achievement-modal').style.display = 'none';
            }
        });

        // Search functionality
        const searchInput = document.getElementById('vscode-search-input');
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                this.performSearch(e.target.value);
            });
        }

        // Terminal input
        const terminalInput = document.getElementById('terminal-input');
        if (terminalInput) {
            terminalInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.executeCommand(e.target.value);
                    e.target.value = '';
                }
            });
        }

        // Auto-save progress
        setInterval(() => {
            this.saveUserProgress();
        }, 30000); // Save every 30 seconds
    }

    toggleDirectory(path) {
        const children = document.querySelector(`[data-parent="${path}"]`);
        const expandIcon = document.querySelector(`[data-path="${path}"] .vscode-expand-icon`);

        if (children.style.display === 'none') {
            children.style.display = 'block';
            expandIcon.className = expandIcon.className.replace('codicon-chevron-right', 'codicon-chevron-down');
        } else {
            children.style.display = 'none';
            expandIcon.className = expandIcon.className.replace('codicon-chevron-down', 'codicon-chevron-right');
        }
    }

    openTab(path) {
        const file = this.fileSystem.get(path);
        if (!file) return;

        const tabId = `tab-${path.replace(/[^a-zA-Z0-9]/g, '-')}`;

        if (!this.tabs.has(tabId)) {
            this.tabs.set(tabId, { path, file, modified: false });
        }

        this.renderTabs();
        this.switchTab(tabId);
    }

    renderTabs() {
        const tabList = document.getElementById('vscode-tab-list');
        if (!tabList) return;

        tabList.innerHTML = '';

        for (let [tabId, tab] of this.tabs) {
            const fileName = tab.path.split('/').pop() || tab.path;
            const tabElement = document.createElement('div');
            tabElement.className = `vscode-tab ${tabId === this.activeTab ? 'active' : ''}`;
            tabElement.dataset.tabId = tabId;
            tabElement.innerHTML = `
                <i class="codicon ${this.getFileIcon(fileName)}"></i>
                <span class="vscode-tab-name">${fileName}${tab.modified ? ' ●' : ''}</span>
                <i class="codicon codicon-close vscode-tab-close" data-tab-id="${tabId}"></i>
            `;

            tabElement.querySelector('.vscode-tab-close').addEventListener('click', (e) => {
                e.stopPropagation();
                this.closeTab(tabId);
            });

            tabList.appendChild(tabElement);
        }
    }

    switchTab(tabId) {
        this.activeTab = tabId;
        const tab = this.tabs.get(tabId);
        if (!tab) return;

        this.renderTabs();
        this.renderEditor(tab);
    }

    renderEditor(tab) {
        const editorContainer = document.querySelector('.vscode-editor-content');
        if (!editorContainer) return;

        let editorHTML = `
            <div class="vscode-editor-header">
                <div class="vscode-breadcrumb">
                    ${tab.path.split('/').map(part => `<span class="vscode-breadcrumb-item">${part}</span>`).join('<i class="codicon codicon-chevron-right"></i>')}
                </div>
            </div>
            <div class="vscode-code-editor">
        `;

        if (tab.file.executable) {
            editorHTML += `
                <div class="vscode-code-actions">
                    <button class="vscode-run-button" data-path="${tab.path}">
                        <i class="codicon codicon-play"></i> Run Code
                    </button>
                    <button class="vscode-debug-button">
                        <i class="codicon codicon-debug"></i> Debug
                    </button>
                </div>
            `;
        }

        editorHTML += `
                <div class="vscode-code-content">
                    <pre><code class="language-${tab.file.language}">${this.escapeHtml(tab.file.content)}</code></pre>
                </div>
            </div>
        `;

        if (tab.file.executable) {
            editorHTML += `
                <div class="vscode-output-panel" id="output-panel" style="display: none;">
                    <div class="vscode-output-header">
                        <span>OUTPUT</span>
                        <i class="codicon codicon-close" onclick="document.getElementById('output-panel').style.display='none'"></i>
                    </div>
                    <div class="vscode-output-content" id="output-content"></div>
                </div>
            `;
        }

        editorContainer.innerHTML = editorHTML;

        // Initialize syntax highlighting
        if (window.Prism) {
            Prism.highlightAll();
        }

        // Add run button functionality
        const runButton = editorContainer.querySelector('.vscode-run-button');
        if (runButton) {
            runButton.addEventListener('click', () => {
                this.executeCode(tab.path, tab.file);
                this.unlockAchievement('code_runner');
            });
        }
    }

    closeTab(tabId) {
        this.tabs.delete(tabId);

        if (this.activeTab === tabId) {
            const remainingTabs = Array.from(this.tabs.keys());
            this.activeTab = remainingTabs.length > 0 ? remainingTabs[0] : null;
        }

        this.renderTabs();

        if (this.activeTab) {
            const tab = this.tabs.get(this.activeTab);
            this.renderEditor(tab);
        } else {
            document.querySelector('.vscode-editor-content').innerHTML = '<div class="vscode-welcome">Select a file to get started</div>';
        }
    }

    switchActivity(activity) {
        // Hide all panels
        document.querySelectorAll('.vscode-file-explorer, .vscode-search-panel, .vscode-extensions-panel').forEach(panel => {
            panel.style.display = 'none';
        });

        // Remove active class from all activity items
        document.querySelectorAll('[data-activity]').forEach(item => {
            item.classList.remove('active');
        });

        // Show selected panel and activate button
        const activeButton = document.querySelector(`[data-activity="${activity}"]`);
        if (activeButton) {
            activeButton.classList.add('active');

            const panelClass = {
                'explorer': '.vscode-file-explorer',
                'search': '.vscode-search-panel',
                'extensions': '.vscode-extensions-panel'
            }[activity];

            if (panelClass) {
                const panel = document.querySelector(panelClass);
                if (panel) panel.style.display = 'block';
            }
        }
    }

    performSearch(query) {
        const resultsContainer = document.getElementById('vscode-search-results');
        if (!resultsContainer || !query.trim()) {
            if (resultsContainer) resultsContainer.innerHTML = '';
            return;
        }

        const results = new Set();
        const searchTerms = query.toLowerCase().split(/\s+/);

        searchTerms.forEach(term => {
            if (this.searchIndex.has(term)) {
                this.searchIndex.get(term).forEach(path => results.add(path));
            }
        });

        let resultsHTML = `<div class="vscode-search-summary">${results.size} results in ${this.fileSystem.size} files</div>`;

        Array.from(results).forEach(path => {
            const file = this.fileSystem.get(path);
            if (file && file.type === 'file') {
                const lines = file.content.split('\n');
                const matchingLines = lines
                    .map((line, index) => ({ line, number: index + 1 }))
                    .filter(({ line }) => searchTerms.some(term => line.toLowerCase().includes(term)))
                    .slice(0, 3);

                if (matchingLines.length > 0) {
                    resultsHTML += `
                        <div class="vscode-search-result-file">
                            <div class="vscode-search-file-name" data-path="${path}">
                                <i class="codicon ${this.getFileIcon(path)}"></i>
                                ${path}
                            </div>
                            <div class="vscode-search-matches">
                                ${matchingLines.map(({ line, number }) => `
                                    <div class="vscode-search-match" data-path="${path}" data-line="${number}">
                                        <span class="vscode-line-number">${number}</span>
                                        <span class="vscode-line-content">${this.highlightSearchTerms(line, searchTerms)}</span>
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                    `;
                }
            }
        });

        resultsContainer.innerHTML = resultsHTML;

        // Add click handlers for search results
        resultsContainer.addEventListener('click', (e) => {
            const searchResult = e.target.closest('[data-path]');
            if (searchResult) {
                const path = searchResult.dataset.path;
                this.openTab(path);
                this.switchActivity('explorer'); // Switch back to file explorer
            }
        });
    }

    highlightSearchTerms(text, terms) {
        let highlightedText = this.escapeHtml(text);
        terms.forEach(term => {
            const regex = new RegExp(`(${this.escapeRegex(term)})`, 'gi');
            highlightedText = highlightedText.replace(regex, '<mark>$1</mark>');
        });
        return highlightedText;
    }

    initializeTerminal() {
        this.terminalCommands = {
            help: () => `Available commands:
  help          - Show this help message
  ls            - List directory contents
  cat <file>    - Display file contents
  run <file>    - Execute code file
  clear         - Clear terminal
  whoami        - Display user info
  skills        - Show technical skills
  projects      - List portfolio projects
  achievements  - Show unlocked achievements
  challenge     - Start a coding challenge`,

            ls: () => {
                const files = Array.from(this.fileSystem.keys())
                    .filter(path => !path.includes('/'))
                    .map(path => {
                        const file = this.fileSystem.get(path);
                        const icon = file.type === 'directory' ? '📁' : '📄';
                        return `${icon} ${path}`;
                    })
                    .join('\n');
                return files || 'No files found';
            },

            cat: (args) => {
                const filename = args[0];
                if (!filename) return 'Usage: cat <filename>';

                const file = this.fileSystem.get(filename);
                if (!file || file.type !== 'file') return `File not found: ${filename}`;

                return file.content;
            },

            run: (args) => {
                const filename = args[0];
                if (!filename) return 'Usage: run <filename>';

                const file = this.fileSystem.get(filename);
                if (!file || file.type !== 'file' || !file.executable) {
                    return `Cannot execute: ${filename}`;
                }

                this.executeCode(filename, file);
                return `Executing ${filename}...`;
            },

            clear: () => {
                document.getElementById('terminal-output').innerHTML = '';
                return '';
            },

            whoami: () => `Michael John Peña - Data Engineering Expert
Location: Datachain Industries
Specialties: Cloud Platforms, API Development, Data Processing
Status: Building the future of interactive portfolios`,

            skills: () => `Technical Skills:
🐍 Python (Pandas, NumPy, Spark)
☁️  Cloud Platforms (AWS, Azure, GCP)
🔌 API Development (REST, GraphQL)
📊 Data Engineering & Analytics
🤖 Machine Learning & AI
🔧 DevOps & CI/CD`,

            projects: () => `Portfolio Projects:
1. Interactive Data Pipeline Demo
2. Real-time API Client
3. Gamified Learning Platform
4. AI-Powered Assistant
5. Collaborative Workspace

Use 'cat src/<filename>' to explore project code`,

            achievements: () => {
                const unlocked = Array.from(this.achievements);
                if (unlocked.length === 0) return 'No achievements unlocked yet. Start exploring!';

                return `Unlocked Achievements (${unlocked.length}):
${unlocked.map(id => `🏆 ${id.replace('_', ' ').toUpperCase()}`).join('\n')}`;
            },

            challenge: () => {
                this.startRandomChallenge();
                return 'Loading coding challenge...';
            }
        };

        this.addTerminalOutput('Welcome to Michael\'s Interactive Portfolio Terminal! Type "help" for available commands.');
    }

    executeCommand(command) {
        const [cmd, ...args] = command.trim().split(/\s+/);

        this.addTerminalOutput(`portfolio@datachain:~$ ${command}`, 'command');

        if (this.terminalCommands[cmd]) {
            const result = this.terminalCommands[cmd](args);
            if (result) this.addTerminalOutput(result);
        } else if (cmd) {
            this.addTerminalOutput(`Command not found: ${cmd}. Type "help" for available commands.`);
        }
    }

    addTerminalOutput(text, type = 'output') {
        const output = document.getElementById('terminal-output');
        if (!output) return;

        const line = document.createElement('div');
        line.className = `vscode-terminal-line ${type}`;
        line.textContent = text;
        output.appendChild(line);

        output.scrollTop = output.scrollHeight;
    }

    async executeCode(path, file) {
        const outputPanel = document.getElementById('output-panel');
        const outputContent = document.getElementById('output-content');

        if (!outputPanel || !outputContent) return;

        outputPanel.style.display = 'block';
        outputContent.innerHTML = '<div class="vscode-output-loading">🔄 Executing code...</div>';

        // Simulate code execution delay
        await new Promise(resolve => setTimeout(resolve, 1000));

        let output = '';

        if (file.language === 'python') {
            output = this.executePython(file.content);
            this.unlockAchievement('data_explorer');
        } else if (file.language === 'javascript') {
            output = await this.executeJavaScript(file.content);
            this.unlockAchievement('api_master');
        } else {
            output = 'Code execution not supported for this file type yet.';
        }

        outputContent.innerHTML = `<pre class="vscode-output-text">${this.escapeHtml(output)}</pre>`;
    }

    executePython(code) {
        // Simulate Python execution with realistic output
        if (code.includes('DataPipeline')) {
            return `📈 Sample data loaded! Try: pipeline.transform_data('aggregate')

DataFrame Info:
- Shape: (1000, 4)
- Columns: user_id, purchase_amount, category, timestamp
- Memory usage: 32.0+ KB

Sample data:
   user_id  purchase_amount    category                  timestamp
0        0        58.176127  electronics 2023-01-01 00:00:00+00:00
1        1        67.400157      books 2023-01-01 01:00:00+00:00
2        2        54.515846   clothing 2023-01-01 02:00:00+00:00

Ready for transformations! 🚀`;
        }

        return `Python execution completed successfully!
Output: [Simulated Python environment - real execution coming soon]

✨ Interactive Python execution with pandas, numpy, and data science libraries
🔄 Results processed and ready for visualization
📊 Data pipeline operations completed`;
    }

    async executeJavaScript(code) {
        try {
            // Create a safe execution environment
            const AsyncFunction = Object.getPrototypeOf(async function(){}).constructor;
            const safeCode = code.replace(/console\.log/g, 'this.log');

            const logs = [];
            const context = {
                log: (...args) => logs.push(args.join(' ')),
                fetch: window.fetch.bind(window),
                console: { log: (...args) => logs.push(args.join(' ')) }
            };

            const func = new AsyncFunction(safeCode);
            await func.call(context);

            return logs.join('\n') || 'Code executed successfully (no output)';

        } catch (error) {
            return `❌ JavaScript Error: ${error.message}`;
        }
    }

    unlockAchievement(achievementId) {
        if (this.achievements.has(achievementId)) return;

        this.achievements.add(achievementId);
        this.saveUserProgress();

        // Update achievement counter
        const counter = document.getElementById('achievement-count');
        if (counter) counter.textContent = this.achievements.size;

        // Show achievement notification
        this.showAchievementNotification(achievementId);
    }

    showAchievementNotification(achievementId) {
        const notification = document.createElement('div');
        notification.className = 'vscode-achievement-notification';
        notification.innerHTML = `
            <div class="vscode-achievement-toast">
                🏆 Achievement Unlocked!
                <div class="vscode-achievement-name">${achievementId.replace('_', ' ').toUpperCase()}</div>
            </div>
        `;

        document.body.appendChild(notification);

        setTimeout(() => {
            notification.remove();
        }, 5000);
    }

    showAchievements() {
        const modal = document.querySelector('.vscode-achievement-modal');
        const achievementList = document.getElementById('achievement-list');

        if (!modal || !achievementList) return;

        const achievementsData = JSON.parse(this.fileSystem.get('achievements.json').content);

        let achievementsHTML = '';
        achievementsData.achievements.forEach(achievement => {
            const unlocked = this.achievements.has(achievement.id);
            achievementsHTML += `
                <div class="vscode-achievement-item ${unlocked ? 'unlocked' : 'locked'}">
                    <div class="vscode-achievement-icon">${achievement.icon}</div>
                    <div class="vscode-achievement-details">
                        <div class="vscode-achievement-name">${achievement.name}</div>
                        <div class="vscode-achievement-description">${achievement.description}</div>
                    </div>
                    <div class="vscode-achievement-status">
                        ${unlocked ? '✅ Unlocked' : '🔒 Locked'}
                    </div>
                </div>
            `;
        });

        achievementList.innerHTML = achievementsHTML;
        modal.style.display = 'flex';
    }

    startRandomChallenge() {
        const challenges = [
            {
                title: "Data Transformation Challenge",
                description: "Transform the sample e-commerce data to find the top-selling category",
                code: "# Complete this function\ndef find_top_category(data):\n    # Your code here\n    pass",
                solution: "data.groupby('category')['purchase_amount'].sum().idxmax()"
            },
            {
                title: "API Integration Challenge",
                description: "Fetch and process user data from multiple endpoints",
                code: "// Complete this async function\nasync function processUserData(userIds) {\n    // Your code here\n}",
                solution: "const users = await Promise.all(userIds.map(id => fetch(`/api/users/${id}`).then(r => r.json()))); return users.map(u => ({ name: u.name, score: calculateScore(u) }));"
            }
        ];

        const challenge = challenges[Math.floor(Math.random() * challenges.length)];

        // Create challenge tab
        const challengeContent = `Challenge: ${challenge.title}

${challenge.description}

${challenge.code}

// Hint: ${challenge.solution}`;

        this.fileSystem.set('challenge.tmp', {
            type: 'file',
            content: challengeContent,
            language: challenge.code.includes('def') ? 'python' : 'javascript',
            executable: true
        });

        this.openTab('challenge.tmp');
        this.unlockAchievement('challenge_solver');
    }

    saveUserProgress() {
        const progress = {
            achievements: Array.from(this.achievements),
            openTabs: Array.from(this.tabs.keys()),
            lastActive: Date.now()
        };

        localStorage.setItem('vscode-portfolio-progress', JSON.stringify(progress));
        localStorage.setItem('vscode-achievements', JSON.stringify(Array.from(this.achievements)));
    }

    loadUserProgress() {
        const progress = JSON.parse(localStorage.getItem('vscode-portfolio-progress') || '{}');

        if (progress.achievements) {
            this.achievements = new Set(progress.achievements);
        }

        // Auto-open README if no tabs
        if (this.tabs.size === 0) {
            this.openTab('README.md');
        }

        // Update achievement counter
        const counter = document.getElementById('achievement-count');
        if (counter) counter.textContent = this.achievements.size;
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    escapeRegex(string) {
        return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.vscodeEnhanced = new VSCodeEnhanced();
    console.log('🚀 VS Code Enhanced Interface Initialized!');
});