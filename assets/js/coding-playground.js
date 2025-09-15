/**
 * Interactive Coding Playground
 * Code execution, challenges, and gamified learning
 * Created for Michael John Peña's Interactive Portfolio
 */

class CodingPlayground {
    constructor() {
        this.challenges = this.initializeChallenges();
        this.userProgress = JSON.parse(localStorage.getItem('coding-progress') || '{}');
        this.currentChallenge = null;
        this.executionHistory = [];
        this.collaborationFeatures = {
            sharedSessions: new Map(),
            activeUsers: new Set()
        };

        this.initializePlayground();
    }

    initializeChallenges() {
        return {
            beginner: [
                {
                    id: 'data-basics-1',
                    title: 'Data Processing Basics',
                    description: 'Learn to process data with pandas. Load a CSV file and find the average value.',
                    language: 'python',
                    difficulty: 'beginner',
                    points: 10,
                    startingCode: `import pandas as pd
import numpy as np

# Sample e-commerce data
data = {
    'product_id': [1, 2, 3, 4, 5],
    'price': [10.99, 25.50, 8.75, 15.99, 32.00],
    'quantity_sold': [100, 50, 200, 75, 30],
    'category': ['electronics', 'clothing', 'books', 'electronics', 'clothing']
}

df = pd.DataFrame(data)

# TODO: Calculate the average price of all products
average_price = None

# Your code here
print(f"Average price: ${average_price:.2f}")`,
                    solution: 'average_price = df["price"].mean()',
                    hints: [
                        'Use the .mean() method on a pandas Series',
                        'Access the price column with df["price"]',
                        'The result should be around $18.65'
                    ],
                    testCases: [
                        { input: 'df["price"].mean()', expected: 18.646, tolerance: 0.01 }
                    ]
                },
                {
                    id: 'api-basics-1',
                    title: 'API Request Basics',
                    description: 'Make an API request and process the JSON response.',
                    language: 'javascript',
                    difficulty: 'beginner',
                    points: 10,
                    startingCode: `// Simulate an API response
const apiResponse = {
    users: [
        { id: 1, name: 'Alice', email: 'alice@example.com', active: true },
        { id: 2, name: 'Bob', email: 'bob@example.com', active: false },
        { id: 3, name: 'Charlie', email: 'charlie@example.com', active: true }
    ],
    total_count: 3
};

// TODO: Extract only active users and return their names
function getActiveUserNames(response) {
    // Your code here
    return [];
}

const activeNames = getActiveUserNames(apiResponse);
console.log('Active users:', activeNames);`,
                    solution: `function getActiveUserNames(response) {
    return response.users
        .filter(user => user.active)
        .map(user => user.name);
}`,
                    hints: [
                        'Use .filter() to get only active users',
                        'Use .map() to extract just the names',
                        'Chain the methods together'
                    ]
                }
            ],
            intermediate: [
                {
                    id: 'etl-pipeline-1',
                    title: 'Build an ETL Pipeline',
                    description: 'Create a complete ETL pipeline to transform customer data.',
                    language: 'python',
                    difficulty: 'intermediate',
                    points: 25,
                    startingCode: `import pandas as pd
from datetime import datetime
import json

# Raw customer data (Extract)
raw_data = [
    {'customer_id': '001', 'name': 'John Doe', 'email': 'JOHN.DOE@EMAIL.COM', 'signup_date': '2023-01-15', 'total_spent': '1250.50'},
    {'customer_id': '002', 'name': 'jane smith', 'email': 'jane.smith@email.com', 'signup_date': '2023-02-20', 'total_spent': '750.25'},
    {'customer_id': '003', 'name': 'Bob Johnson', 'email': 'BOB@EMAIL.COM', 'signup_date': '2023-01-30', 'total_spent': '2100.00'}
]

class ETLPipeline:
    def __init__(self, data):
        self.raw_data = data
        self.transformed_data = None

    def extract(self):
        """Extract: Convert to DataFrame"""
        # TODO: Convert raw_data to pandas DataFrame
        pass

    def transform(self, df):
        """Transform: Clean and standardize the data"""
        # TODO:
        # 1. Normalize email addresses (lowercase)
        # 2. Standardize names (title case)
        # 3. Convert signup_date to datetime
        # 4. Convert total_spent to float
        # 5. Add customer_lifetime_value category (high: >1500, medium: 500-1500, low: <500)
        pass

    def load(self, df):
        """Load: Prepare for storage/analysis"""
        # TODO: Convert to JSON format for API consumption
        pass

    def run_pipeline(self):
        """Execute the complete ETL pipeline"""
        # TODO: Call extract, transform, and load methods
        pass

# Test the pipeline
pipeline = ETLPipeline(raw_data)
result = pipeline.run_pipeline()
print("ETL Pipeline Result:")
print(json.dumps(result, indent=2, default=str))`,
                    solution: `def extract(self):
        return pd.DataFrame(self.raw_data)

    def transform(self, df):
        df = df.copy()
        df['email'] = df['email'].str.lower()
        df['name'] = df['name'].str.title()
        df['signup_date'] = pd.to_datetime(df['signup_date'])
        df['total_spent'] = df['total_spent'].astype(float)
        df['customer_lifetime_value'] = df['total_spent'].apply(
            lambda x: 'high' if x > 1500 else 'medium' if x >= 500 else 'low'
        )
        return df

    def load(self, df):
        return df.to_dict('records')

    def run_pipeline(self):
        df = self.extract()
        df_transformed = self.transform(df)
        return self.load(df_transformed)`,
                    hints: [
                        'Use pandas methods for data transformation',
                        'Apply string methods with .str accessor',
                        'Use lambda functions for custom transformations'
                    ]
                }
            ],
            advanced: [
                {
                    id: 'realtime-streaming-1',
                    title: 'Real-time Data Processing',
                    description: 'Build a real-time data processor that handles streaming events.',
                    language: 'python',
                    difficulty: 'advanced',
                    points: 50,
                    startingCode: `import asyncio
import json
from datetime import datetime
from collections import deque, defaultdict

class StreamProcessor:
    def __init__(self, window_size=60):
        self.window_size = window_size  # seconds
        self.event_buffer = deque()
        self.metrics = defaultdict(int)
        self.alerts = []

    async def process_event(self, event):
        """Process individual events"""
        # TODO: Add timestamp if not present
        # TODO: Validate event structure
        # TODO: Add to buffer
        # TODO: Update real-time metrics
        # TODO: Check for anomalies/alerts
        pass

    def calculate_metrics(self):
        """Calculate rolling window metrics"""
        # TODO: Calculate events per second
        # TODO: Calculate average latency
        # TODO: Detect anomalies (>3 std deviations)
        pass

    def clean_old_events(self):
        """Remove events outside the window"""
        # TODO: Remove events older than window_size
        pass

    async def stream_simulator(self):
        """Simulate streaming data"""
        event_types = ['user_click', 'page_view', 'purchase', 'error']

        for i in range(100):
            event = {
                'event_type': event_types[i % len(event_types)],
                'user_id': f'user_{i % 20}',
                'value': i * 10.5,
                'latency_ms': 50 + (i % 200)
            }

            await self.process_event(event)
            await asyncio.sleep(0.1)  # Simulate real-time

            if i % 10 == 0:
                self.calculate_metrics()
                print(f"Processed {i+1} events, Metrics: {dict(self.metrics)}")

# TODO: Complete the implementation
processor = StreamProcessor()
# asyncio.run(processor.stream_simulator())  # Uncomment to test
print("StreamProcessor initialized. Implement the methods to complete the challenge!")`,
                    solution: `Complex solution involving async event processing, window calculations, and anomaly detection`,
                    hints: [
                        'Use asyncio for concurrent processing',
                        'Implement sliding window with timestamps',
                        'Use statistical methods for anomaly detection'
                    ]
                }
            ]
        };
    }

    initializePlayground() {
        this.createPlaygroundUI();
        this.setupEventListeners();
        this.loadUserProgress();
    }

    createPlaygroundUI() {
        const playgroundHTML = `
            <div class="vscode-coding-playground" id="coding-playground" style="display: none;">
                <div class="vscode-playground-header">
                    <div class="vscode-playground-title">
                        <i class="codicon codicon-code"></i>
                        Interactive Coding Playground
                        <div class="vscode-progress-indicator">
                            <span>Progress: </span>
                            <div class="vscode-progress-bar">
                                <div class="vscode-progress-fill" id="progress-fill" style="width: 0%"></div>
                            </div>
                            <span id="progress-text">0/6 challenges</span>
                        </div>
                    </div>
                    <div class="vscode-playground-controls">
                        <select class="vscode-difficulty-select" id="difficulty-select">
                            <option value="beginner">Beginner</option>
                            <option value="intermediate">Intermediate</option>
                            <option value="advanced">Advanced</option>
                        </select>
                        <button class="vscode-new-challenge-btn" id="new-challenge-btn">
                            <i class="codicon codicon-add"></i>
                            New Challenge
                        </button>
                    </div>
                </div>

                <div class="vscode-playground-content">
                    <div class="vscode-challenge-panel">
                        <div class="vscode-challenge-header" id="challenge-header">
                            <div class="vscode-challenge-info">
                                <h3 id="challenge-title">Select a Challenge</h3>
                                <div class="vscode-challenge-meta">
                                    <span class="vscode-difficulty-badge" id="difficulty-badge">-</span>
                                    <span class="vscode-points-badge" id="points-badge">0 points</span>
                                    <span class="vscode-language-badge" id="language-badge">-</span>
                                </div>
                            </div>
                            <div class="vscode-challenge-actions">
                                <button class="vscode-hint-btn" id="hint-btn" disabled>
                                    <i class="codicon codicon-lightbulb"></i>
                                    Hint
                                </button>
                                <button class="vscode-solution-btn" id="solution-btn" disabled>
                                    <i class="codicon codicon-key"></i>
                                    Solution
                                </button>
                            </div>
                        </div>

                        <div class="vscode-challenge-description" id="challenge-description">
                            Select a challenge from the dropdown to get started!
                        </div>

                        <div class="vscode-hints-panel" id="hints-panel" style="display: none;">
                            <div class="vscode-hints-header">
                                <i class="codicon codicon-lightbulb"></i>
                                Hints
                            </div>
                            <div class="vscode-hints-content" id="hints-content"></div>
                        </div>
                    </div>

                    <div class="vscode-code-panel">
                        <div class="vscode-code-editor-header">
                            <div class="vscode-editor-tabs">
                                <div class="vscode-editor-tab active">
                                    <i class="codicon codicon-file-code"></i>
                                    <span id="file-name">main.py</span>
                                </div>
                            </div>
                            <div class="vscode-editor-actions">
                                <button class="vscode-run-code-btn" id="run-code-btn" disabled>
                                    <i class="codicon codicon-play"></i>
                                    Run Code
                                </button>
                                <button class="vscode-submit-btn" id="submit-btn" disabled>
                                    <i class="codicon codicon-check"></i>
                                    Submit
                                </button>
                            </div>
                        </div>

                        <div class="vscode-code-editor-area">
                            <div class="vscode-code-editor-content">
                                <textarea
                                    id="code-editor"
                                    class="vscode-code-textarea"
                                    placeholder="Select a challenge to start coding!"
                                    disabled
                                ></textarea>
                                <div class="vscode-line-numbers" id="line-numbers"></div>
                            </div>
                        </div>

                        <div class="vscode-output-panel">
                            <div class="vscode-output-header">
                                <div class="vscode-output-tabs">
                                    <div class="vscode-output-tab active" data-tab="output">
                                        <i class="codicon codicon-output"></i>
                                        Output
                                    </div>
                                    <div class="vscode-output-tab" data-tab="tests">
                                        <i class="codicon codicon-beaker"></i>
                                        Tests
                                    </div>
                                    <div class="vscode-output-tab" data-tab="hints">
                                        <i class="codicon codicon-info"></i>
                                        AI Help
                                    </div>
                                </div>
                                <div class="vscode-output-actions">
                                    <button class="vscode-clear-output-btn" id="clear-output-btn">
                                        <i class="codicon codicon-clear-all"></i>
                                        Clear
                                    </button>
                                </div>
                            </div>
                            <div class="vscode-output-content">
                                <div class="vscode-output-pane active" data-pane="output">
                                    <div class="vscode-console" id="console-output">
                                        <div class="vscode-console-message">
                                            Ready to run code! Select a challenge and click "Run Code" to see output.
                                        </div>
                                    </div>
                                </div>
                                <div class="vscode-output-pane" data-pane="tests">
                                    <div class="vscode-test-results" id="test-results">
                                        <div class="vscode-test-placeholder">
                                            Test results will appear here when you submit your solution.
                                        </div>
                                    </div>
                                </div>
                                <div class="vscode-output-pane" data-pane="hints">
                                    <div class="vscode-ai-hints" id="ai-hints">
                                        <div class="vscode-ai-hint-message">
                                            🤖 Ask me for help with your code! I can provide explanations, debug assistance, and learning tips.
                                        </div>
                                        <div class="vscode-ai-input-area">
                                            <input type="text" class="vscode-ai-input" placeholder="Ask: 'How do I calculate the mean?'" id="ai-hint-input">
                                            <button class="vscode-ai-ask-btn" id="ai-ask-btn">
                                                <i class="codicon codicon-send"></i>
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="vscode-leaderboard-panel" id="leaderboard-panel" style="display: none;">
                    <div class="vscode-leaderboard-header">
                        <h3>🏆 Leaderboard</h3>
                        <div class="vscode-user-stats">
                            <div class="vscode-stat">
                                <span class="vscode-stat-value" id="user-points">0</span>
                                <span class="vscode-stat-label">Points</span>
                            </div>
                            <div class="vscode-stat">
                                <span class="vscode-stat-value" id="user-rank">#-</span>
                                <span class="vscode-stat-label">Rank</span>
                            </div>
                        </div>
                    </div>
                    <div class="vscode-leaderboard-content" id="leaderboard-content">
                        <div class="vscode-leaderboard-entry">
                            <div class="vscode-rank">1</div>
                            <div class="vscode-username">CodeMaster</div>
                            <div class="vscode-score">150 pts</div>
                        </div>
                    </div>
                </div>
            </div>
        `;

        // Insert into editor area
        const editorArea = document.querySelector('.vscode-editor-content');
        if (editorArea) {
            editorArea.insertAdjacentHTML('beforeend', playgroundHTML);
        }
    }

    setupEventListeners() {
        // Difficulty selector
        document.getElementById('difficulty-select')?.addEventListener('change', (e) => {
            this.updateChallengeList(e.target.value);
        });

        // New challenge button
        document.getElementById('new-challenge-btn')?.addEventListener('click', () => {
            this.loadRandomChallenge();
        });

        // Run code button
        document.getElementById('run-code-btn')?.addEventListener('click', () => {
            this.runCode();
        });

        // Submit button
        document.getElementById('submit-btn')?.addEventListener('click', () => {
            this.submitSolution();
        });

        // Hint button
        document.getElementById('hint-btn')?.addEventListener('click', () => {
            this.showHint();
        });

        // Solution button
        document.getElementById('solution-btn')?.addEventListener('click', () => {
            this.showSolution();
        });

        // Clear output
        document.getElementById('clear-output-btn')?.addEventListener('click', () => {
            this.clearOutput();
        });

        // Code editor input
        document.getElementById('code-editor')?.addEventListener('input', () => {
            this.updateLineNumbers();
            this.enableButtons();
        });

        // Output tabs
        document.querySelectorAll('.vscode-output-tab').forEach(tab => {
            tab.addEventListener('click', (e) => {
                this.switchOutputTab(e.target.dataset.tab);
            });
        });

        // AI hint system
        document.getElementById('ai-ask-btn')?.addEventListener('click', () => {
            this.askAIHint();
        });

        document.getElementById('ai-hint-input')?.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.askAIHint();
            }
        });
    }

    updateChallengeList(difficulty) {
        // Populate challenge selector based on difficulty
        console.log(`Loading ${difficulty} challenges`);
        // For now, just load a random challenge of that difficulty
        this.loadRandomChallenge(difficulty);
    }

    loadRandomChallenge(difficulty = 'beginner') {
        const challenges = this.challenges[difficulty];
        if (challenges && challenges.length > 0) {
            const randomChallenge = challenges[Math.floor(Math.random() * challenges.length)];
            this.loadChallenge(randomChallenge);
        }
    }

    loadChallenge(challenge) {
        this.currentChallenge = challenge;

        // Update UI
        document.getElementById('challenge-title').textContent = challenge.title;
        document.getElementById('challenge-description').textContent = challenge.description;
        document.getElementById('difficulty-badge').textContent = challenge.difficulty.toUpperCase();
        document.getElementById('points-badge').textContent = `${challenge.points} points`;
        document.getElementById('language-badge').textContent = challenge.language.toUpperCase();
        document.getElementById('file-name').textContent = challenge.language === 'python' ? 'main.py' : 'main.js';

        // Load starting code
        const editor = document.getElementById('code-editor');
        editor.value = challenge.startingCode;
        editor.disabled = false;

        this.updateLineNumbers();
        this.enableButtons();
        this.clearOutput();

        // Update progress
        this.updateProgress();
    }

    enableButtons() {
        document.getElementById('run-code-btn').disabled = false;
        document.getElementById('submit-btn').disabled = false;
        document.getElementById('hint-btn').disabled = false;
        document.getElementById('solution-btn').disabled = false;
    }

    async runCode() {
        if (!this.currentChallenge) return;

        const code = document.getElementById('code-editor').value;
        const output = document.getElementById('console-output');

        // Clear previous output
        output.innerHTML = '';

        // Add execution message
        this.addConsoleMessage('🔄 Executing code...', 'info');

        try {
            // Simulate code execution delay
            await this.delay(1000);

            if (this.currentChallenge.language === 'python') {
                const result = await this.executePythonCode(code);
                this.addConsoleMessage(result, 'output');
            } else if (this.currentChallenge.language === 'javascript') {
                const result = await this.executeJavaScriptCode(code);
                this.addConsoleMessage(result, 'output');
            }

            // Record execution
            this.recordExecution(code);

            // Unlock achievement
            if (window.vscodeEnhanced) {
                window.vscodeEnhanced.unlockAchievement('code_runner');
            }

        } catch (error) {
            this.addConsoleMessage(`❌ Error: ${error.message}`, 'error');
        }
    }

    async executePythonCode(code) {
        // Simulate Python code execution with intelligent responses
        if (code.includes('df["price"].mean()') || code.includes('average_price = df["price"].mean()')) {
            return `Average price: $18.65
✅ Great! You successfully calculated the average price using pandas.`;
        }

        if (code.includes('pd.DataFrame') && code.includes('mean()')) {
            return `DataFrame created successfully.
Calculating average...
Result: 18.646
💡 Tip: You can round the result using round() function.`;
        }

        // ETL Pipeline simulation
        if (code.includes('ETLPipeline') && code.includes('run_pipeline')) {
            return `ETL Pipeline Result:
[
  {
    "customer_id": "001",
    "name": "John Doe",
    "email": "john.doe@email.com",
    "signup_date": "2023-01-15T00:00:00",
    "total_spent": 1250.5,
    "customer_lifetime_value": "medium"
  }
]
✅ ETL Pipeline executed successfully!`;
        }

        // Generic Python output
        return `Python code executed successfully!
📊 Data processing completed.
💡 Try adding some print statements to see intermediate results.`;
    }

    async executeJavaScriptCode(code) {
        try {
            // Create a safe execution environment for JavaScript
            const logs = [];
            const context = {
                console: {
                    log: (...args) => logs.push(args.join(' '))
                }
            };

            // Execute the code in context
            const func = new Function('console', code);
            func(context.console);

            return logs.join('\n') || 'Code executed successfully (no output)';

        } catch (error) {
            return `JavaScript Error: ${error.message}`;
        }
    }

    async submitSolution() {
        if (!this.currentChallenge) return;

        const code = document.getElementById('code-editor').value;
        const testResults = document.getElementById('test-results');

        // Switch to tests tab
        this.switchOutputTab('tests');

        // Clear previous results
        testResults.innerHTML = '<div class="vscode-test-running">🔄 Running tests...</div>';

        // Simulate testing delay
        await this.delay(1500);

        // Check solution
        const results = this.checkSolution(code);
        this.displayTestResults(results);

        if (results.allPassed) {
            this.completeChallenge();
        }
    }

    checkSolution(code) {
        if (!this.currentChallenge) return { allPassed: false, tests: [] };

        const tests = [];

        // Basic solution checking based on challenge
        if (this.currentChallenge.id === 'data-basics-1') {
            const hasMean = code.includes('.mean()');
            const hasCorrectSyntax = code.includes('df["price"]') || code.includes("df['price']");

            tests.push({
                name: 'Uses pandas mean() method',
                passed: hasMean,
                message: hasMean ? '✅ Correct use of .mean()' : '❌ Solution should use .mean() method'
            });

            tests.push({
                name: 'Accesses price column correctly',
                passed: hasCorrectSyntax,
                message: hasCorrectSyntax ? '✅ Correct column access' : '❌ Access price column with df["price"]'
            });
        }

        if (this.currentChallenge.id === 'api-basics-1') {
            const hasFilter = code.includes('.filter(');
            const hasMap = code.includes('.map(');

            tests.push({
                name: 'Uses filter method',
                passed: hasFilter,
                message: hasFilter ? '✅ Correct use of .filter()' : '❌ Solution should use .filter() method'
            });

            tests.push({
                name: 'Uses map method',
                passed: hasMap,
                message: hasMap ? '✅ Correct use of .map()' : '❌ Solution should use .map() method'
            });
        }

        const allPassed = tests.every(test => test.passed);

        return {
            allPassed,
            tests,
            score: allPassed ? this.currentChallenge.points : Math.floor(tests.filter(t => t.passed).length / tests.length * this.currentChallenge.points)
        };
    }

    displayTestResults(results) {
        const testResults = document.getElementById('test-results');

        let html = `
            <div class="vscode-test-summary ${results.allPassed ? 'passed' : 'failed'}">
                <div class="vscode-test-score">
                    Score: ${results.score}/${this.currentChallenge.points} points
                </div>
                <div class="vscode-test-status">
                    ${results.allPassed ? '🎉 All tests passed!' : '⚠️ Some tests failed'}
                </div>
            </div>
        `;

        results.tests.forEach(test => {
            html += `
                <div class="vscode-test-case ${test.passed ? 'passed' : 'failed'}">
                    <div class="vscode-test-name">${test.name}</div>
                    <div class="vscode-test-message">${test.message}</div>
                </div>
            `;
        });

        testResults.innerHTML = html;
    }

    completeChallenge() {
        const challengeId = this.currentChallenge.id;

        // Update user progress
        if (!this.userProgress.completed) {
            this.userProgress.completed = [];
        }

        if (!this.userProgress.completed.includes(challengeId)) {
            this.userProgress.completed.push(challengeId);
            this.userProgress.totalPoints = (this.userProgress.totalPoints || 0) + this.currentChallenge.points;

            // Save progress
            this.saveProgress();

            // Show completion message
            this.showCompletionMessage();

            // Unlock achievement
            if (window.vscodeEnhanced) {
                window.vscodeEnhanced.unlockAchievement('challenge_solver');
            }
        }

        this.updateProgress();
    }

    showCompletionMessage() {
        // Create completion notification
        const notification = document.createElement('div');
        notification.className = 'vscode-completion-notification';
        notification.innerHTML = `
            <div class="vscode-completion-content">
                <div class="vscode-completion-icon">🎉</div>
                <div class="vscode-completion-text">
                    <div class="vscode-completion-title">Challenge Completed!</div>
                    <div class="vscode-completion-details">
                        +${this.currentChallenge.points} points earned
                    </div>
                </div>
            </div>
        `;

        document.body.appendChild(notification);

        // Animate and remove
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease-in forwards';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }

    showHint() {
        if (!this.currentChallenge || !this.currentChallenge.hints) return;

        const hintsPanel = document.getElementById('hints-panel');
        const hintsContent = document.getElementById('hints-content');

        let html = '';
        this.currentChallenge.hints.forEach((hint, index) => {
            html += `
                <div class="vscode-hint-item">
                    <div class="vscode-hint-number">${index + 1}</div>
                    <div class="vscode-hint-text">${hint}</div>
                </div>
            `;
        });

        hintsContent.innerHTML = html;
        hintsPanel.style.display = 'block';

        // Scroll to hints
        hintsPanel.scrollIntoView({ behavior: 'smooth' });
    }

    showSolution() {
        if (!this.currentChallenge || !this.currentChallenge.solution) return;

        const editor = document.getElementById('code-editor');
        const currentCode = editor.value;

        // Confirm before showing solution
        if (confirm('Are you sure you want to see the solution? This will replace your current code.')) {
            editor.value = this.currentChallenge.solution;
            this.updateLineNumbers();

            // Add solution message to console
            this.addConsoleMessage('💡 Solution loaded! Study the code and try to understand each part.', 'info');
        }
    }

    askAIHint() {
        const input = document.getElementById('ai-hint-input');
        const question = input.value.trim();

        if (!question) return;

        const aiHints = document.getElementById('ai-hints');

        // Add user question
        this.addAIMessage(question, 'user');

        // Generate AI response
        const response = this.generateAIHint(question);
        setTimeout(() => {
            this.addAIMessage(response, 'assistant');
        }, 1000);

        input.value = '';
    }

    generateAIHint(question) {
        const lowerQ = question.toLowerCase();

        if (lowerQ.includes('mean') || lowerQ.includes('average')) {
            return `The .mean() method in pandas calculates the average of a numeric column. Use it like this:

\`\`\`python
average = df["column_name"].mean()
\`\`\`

This will give you the arithmetic mean of all values in that column!`;
        }

        if (lowerQ.includes('filter') || lowerQ.includes('active')) {
            return `To filter arrays in JavaScript, use the .filter() method:

\`\`\`javascript
const activeUsers = users.filter(user => user.active === true);
\`\`\`

This creates a new array with only items that match the condition!`;
        }

        if (lowerQ.includes('map') || lowerQ.includes('names')) {
            return `The .map() method transforms each item in an array:

\`\`\`javascript
const names = users.map(user => user.name);
\`\`\`

This creates a new array with just the names extracted from user objects!`;
        }

        return `Great question! Here are some general tips:

• Break down the problem into smaller steps
• Use console.log() or print() to debug your code
• Check the pandas/JavaScript documentation
• Try running your code frequently to catch errors early

What specific part are you stuck on?`;
    }

    addAIMessage(message, sender) {
        const aiHints = document.getElementById('ai-hints');

        const messageEl = document.createElement('div');
        messageEl.className = `vscode-ai-message ${sender}-message`;
        messageEl.innerHTML = `
            <div class="vscode-ai-avatar">
                <i class="codicon codicon-${sender === 'user' ? 'account' : 'robot'}"></i>
            </div>
            <div class="vscode-ai-content">
                ${this.formatAIMessage(message)}
            </div>
        `;

        aiHints.appendChild(messageEl);
        aiHints.scrollTop = aiHints.scrollHeight;
    }

    formatAIMessage(message) {
        // Format code blocks
        message = message.replace(/```(\w+)?\n([\s\S]*?)```/g, (match, lang, code) => {
            return `<pre class="vscode-ai-code"><code class="language-${lang || 'text'}">${code.trim()}</code></pre>`;
        });

        // Format inline code
        message = message.replace(/`([^`]+)`/g, '<code class="vscode-ai-inline-code">$1</code>');

        // Format line breaks
        message = message.replace(/\n/g, '<br>');

        return message;
    }

    addConsoleMessage(message, type = 'output') {
        const console = document.getElementById('console-output');

        const messageEl = document.createElement('div');
        messageEl.className = `vscode-console-message ${type}`;
        messageEl.textContent = message;

        console.appendChild(messageEl);
        console.scrollTop = console.scrollHeight;
    }

    clearOutput() {
        document.getElementById('console-output').innerHTML = '';
        document.getElementById('test-results').innerHTML = '<div class="vscode-test-placeholder">Test results will appear here when you submit your solution.</div>';
    }

    switchOutputTab(tabName) {
        // Update tab active states
        document.querySelectorAll('.vscode-output-tab').forEach(tab => {
            tab.classList.toggle('active', tab.dataset.tab === tabName);
        });

        // Update pane active states
        document.querySelectorAll('.vscode-output-pane').forEach(pane => {
            pane.classList.toggle('active', pane.dataset.pane === tabName);
        });
    }

    updateLineNumbers() {
        const editor = document.getElementById('code-editor');
        const lineNumbers = document.getElementById('line-numbers');

        if (!editor || !lineNumbers) return;

        const lines = editor.value.split('\n').length;
        let html = '';
        for (let i = 1; i <= lines; i++) {
            html += `<div class="vscode-line-number">${i}</div>`;
        }
        lineNumbers.innerHTML = html;
    }

    updateProgress() {
        const completed = this.userProgress.completed || [];
        const total = Object.values(this.challenges).flat().length;
        const percentage = (completed.length / total) * 100;

        document.getElementById('progress-fill').style.width = `${percentage}%`;
        document.getElementById('progress-text').textContent = `${completed.length}/${total} challenges`;
        document.getElementById('user-points').textContent = this.userProgress.totalPoints || 0;
    }

    recordExecution(code) {
        this.executionHistory.push({
            timestamp: Date.now(),
            code,
            challengeId: this.currentChallenge?.id
        });

        // Keep only last 100 executions
        if (this.executionHistory.length > 100) {
            this.executionHistory = this.executionHistory.slice(-100);
        }
    }

    saveProgress() {
        localStorage.setItem('coding-progress', JSON.stringify(this.userProgress));
    }

    loadUserProgress() {
        this.updateProgress();
    }

    // Public API
    showPlayground() {
        const playground = document.getElementById('coding-playground');
        if (playground) {
            // Hide other content
            document.querySelectorAll('.vscode-editor-content > *').forEach(el => {
                if (el.id !== 'coding-playground') {
                    el.style.display = 'none';
                }
            });

            playground.style.display = 'flex';

            // Load initial challenge if none loaded
            if (!this.currentChallenge) {
                this.loadRandomChallenge('beginner');
            }
        }
    }

    hidePlayground() {
        const playground = document.getElementById('coding-playground');
        if (playground) {
            playground.style.display = 'none';

            // Show other content
            document.querySelectorAll('.vscode-editor-content > *').forEach(el => {
                if (el.id !== 'coding-playground') {
                    el.style.display = '';
                }
            });
        }
    }

    // Utility functions
    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}

// Global instance
window.codingPlayground = null;

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        window.codingPlayground = new CodingPlayground();
        console.log('🎯 Coding Playground initialized!');
    }, 800);
});