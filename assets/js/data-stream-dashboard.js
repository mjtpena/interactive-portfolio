/**
 * Real-time Data Streaming Dashboard
 * Simulates live data processing and visualization
 * Created for Michael John Peña's Interactive Portfolio
 */

class DataStreamDashboard {
    constructor() {
        this.isStreaming = false;
        this.streamInterval = null;
        this.dataBuffer = [];
        this.metrics = {
            totalRecords: 0,
            averageLatency: 0,
            errorRate: 0,
            throughputPerSecond: 0
        };

        this.subscribers = new Set();
        this.charts = new Map();

        // Simulated data sources
        this.dataSources = [
            'user-events',
            'api-requests',
            'database-metrics',
            'cloud-services',
            'ml-predictions'
        ];

        this.initializeDashboard();
    }

    initializeDashboard() {
        this.createDashboardUI();
        this.setupEventListeners();
        this.startHeartbeat();
    }

    createDashboardUI() {
        // Create dashboard panel in the editor area
        const dashboardHTML = `
            <div class="vscode-data-dashboard" id="data-dashboard" style="display: none;">
                <div class="vscode-dashboard-header">
                    <div class="vscode-dashboard-title">
                        <i class="codicon codicon-pulse"></i>
                        Live Data Stream Dashboard
                    </div>
                    <div class="vscode-dashboard-controls">
                        <button class="vscode-stream-toggle" id="stream-toggle">
                            <i class="codicon codicon-play"></i>
                            Start Stream
                        </button>
                        <button class="vscode-dashboard-clear" id="clear-data">
                            <i class="codicon codicon-clear-all"></i>
                            Clear
                        </button>
                        <select class="vscode-data-source-select" id="data-source-select">
                            <option value="all">All Sources</option>
                            ${this.dataSources.map(source => `<option value="${source}">${source}</option>`).join('')}
                        </select>
                    </div>
                </div>

                <div class="vscode-dashboard-content">
                    <div class="vscode-metrics-panel">
                        <div class="vscode-metric-card">
                            <div class="vscode-metric-icon">
                                <i class="codicon codicon-database"></i>
                            </div>
                            <div class="vscode-metric-content">
                                <div class="vscode-metric-value" id="total-records">0</div>
                                <div class="vscode-metric-label">Total Records</div>
                            </div>
                        </div>

                        <div class="vscode-metric-card">
                            <div class="vscode-metric-icon">
                                <i class="codicon codicon-dashboard"></i>
                            </div>
                            <div class="vscode-metric-content">
                                <div class="vscode-metric-value" id="throughput">0</div>
                                <div class="vscode-metric-label">Records/sec</div>
                            </div>
                        </div>

                        <div class="vscode-metric-card">
                            <div class="vscode-metric-icon">
                                <i class="codicon codicon-clock"></i>
                            </div>
                            <div class="vscode-metric-content">
                                <div class="vscode-metric-value" id="latency">0ms</div>
                                <div class="vscode-metric-label">Avg Latency</div>
                            </div>
                        </div>

                        <div class="vscode-metric-card">
                            <div class="vscode-metric-icon">
                                <i class="codicon codicon-error"></i>
                            </div>
                            <div class="vscode-metric-content">
                                <div class="vscode-metric-value" id="error-rate">0%</div>
                                <div class="vscode-metric-label">Error Rate</div>
                            </div>
                        </div>
                    </div>

                    <div class="vscode-charts-panel">
                        <div class="vscode-chart-container">
                            <div class="vscode-chart-header">
                                <h4>Real-time Throughput</h4>
                                <div class="vscode-chart-controls">
                                    <button class="vscode-chart-btn active" data-timeframe="1m">1M</button>
                                    <button class="vscode-chart-btn" data-timeframe="5m">5M</button>
                                    <button class="vscode-chart-btn" data-timeframe="1h">1H</button>
                                </div>
                            </div>
                            <canvas id="throughput-chart" width="400" height="200"></canvas>
                        </div>

                        <div class="vscode-chart-container">
                            <div class="vscode-chart-header">
                                <h4>Data Sources Breakdown</h4>
                            </div>
                            <canvas id="sources-chart" width="400" height="200"></canvas>
                        </div>
                    </div>

                    <div class="vscode-stream-panel">
                        <div class="vscode-stream-header">
                            <h4>Live Data Stream</h4>
                            <div class="vscode-stream-status">
                                <span class="vscode-status-indicator" id="stream-status">Stopped</span>
                                <div class="vscode-stream-rate">Rate: <span id="stream-rate">0</span>/s</div>
                            </div>
                        </div>
                        <div class="vscode-stream-content" id="stream-content">
                            <div class="vscode-stream-message">
                                Click "Start Stream" to begin receiving live data...
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;

        // Insert dashboard into editor area
        const editorArea = document.querySelector('.vscode-editor-content');
        if (editorArea) {
            editorArea.insertAdjacentHTML('beforeend', dashboardHTML);
        }
    }

    setupEventListeners() {
        // Stream toggle
        document.getElementById('stream-toggle')?.addEventListener('click', () => {
            this.toggleStream();
        });

        // Clear data
        document.getElementById('clear-data')?.addEventListener('click', () => {
            this.clearData();
        });

        // Data source filter
        document.getElementById('data-source-select')?.addEventListener('change', (e) => {
            this.filterDataSource(e.target.value);
        });

        // Chart timeframe controls
        document.querySelectorAll('.vscode-chart-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                document.querySelectorAll('.vscode-chart-btn').forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                this.updateChartTimeframe(e.target.dataset.timeframe);
            });
        });
    }

    toggleStream() {
        const toggleBtn = document.getElementById('stream-toggle');
        const statusIndicator = document.getElementById('stream-status');

        if (!this.isStreaming) {
            this.startStream();
            toggleBtn.innerHTML = '<i class="codicon codicon-stop"></i> Stop Stream';
            statusIndicator.textContent = 'Streaming';
            statusIndicator.className = 'vscode-status-indicator streaming';
        } else {
            this.stopStream();
            toggleBtn.innerHTML = '<i class="codicon codicon-play"></i> Start Stream';
            statusIndicator.textContent = 'Stopped';
            statusIndicator.className = 'vscode-status-indicator stopped';
        }
    }

    startStream() {
        this.isStreaming = true;

        // Simulate varying data rates
        const baseInterval = 200; // 5 records per second base

        this.streamInterval = setInterval(() => {
            if (!this.isStreaming) return;

            const batchSize = Math.floor(Math.random() * 5) + 1;

            for (let i = 0; i < batchSize; i++) {
                const record = this.generateDataRecord();
                this.processRecord(record);
                this.updateMetrics();
            }

            this.updateUI();

        }, baseInterval);

        // Unlock achievement
        if (window.vscodeEnhanced) {
            window.vscodeEnhanced.unlockAchievement('data_explorer');
        }
    }

    stopStream() {
        this.isStreaming = false;
        if (this.streamInterval) {
            clearInterval(this.streamInterval);
            this.streamInterval = null;
        }
    }

    generateDataRecord() {
        const sources = this.dataSources;
        const source = sources[Math.floor(Math.random() * sources.length)];

        const record = {
            id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
            timestamp: new Date().toISOString(),
            source: source,
            latency: Math.floor(Math.random() * 100) + 10, // 10-110ms
            success: Math.random() > 0.05, // 95% success rate
            size: Math.floor(Math.random() * 1024) + 100, // 100-1124 bytes
            metadata: this.generateMetadata(source)
        };

        return record;
    }

    generateMetadata(source) {
        const metadata = {
            'user-events': () => ({
                userId: Math.floor(Math.random() * 10000),
                event: ['click', 'view', 'purchase', 'signup'][Math.floor(Math.random() * 4)],
                location: ['US', 'UK', 'CA', 'AU', 'DE'][Math.floor(Math.random() * 5)]
            }),
            'api-requests': () => ({
                endpoint: ['/api/users', '/api/orders', '/api/products'][Math.floor(Math.random() * 3)],
                method: ['GET', 'POST', 'PUT'][Math.floor(Math.random() * 3)],
                statusCode: Math.random() > 0.05 ? 200 : [400, 404, 500][Math.floor(Math.random() * 3)]
            }),
            'database-metrics': () => ({
                cpu: Math.floor(Math.random() * 100),
                memory: Math.floor(Math.random() * 100),
                connections: Math.floor(Math.random() * 50) + 10
            }),
            'cloud-services': () => ({
                service: ['lambda', 'ecs', 'rds', 's3'][Math.floor(Math.random() * 4)],
                region: ['us-east-1', 'us-west-2', 'eu-west-1'][Math.floor(Math.random() * 3)],
                cost: (Math.random() * 10).toFixed(2)
            }),
            'ml-predictions': () => ({
                model: ['recommendation', 'fraud-detection', 'sentiment'][Math.floor(Math.random() * 3)],
                confidence: (Math.random() * 100).toFixed(1),
                prediction: Math.random() > 0.5 ? 'positive' : 'negative'
            })
        };

        return metadata[source] ? metadata[source]() : {};
    }

    processRecord(record) {
        this.dataBuffer.push(record);

        // Keep only last 1000 records for performance
        if (this.dataBuffer.length > 1000) {
            this.dataBuffer = this.dataBuffer.slice(-1000);
        }

        // Update metrics
        this.metrics.totalRecords++;

        // Display in stream panel
        this.displayStreamRecord(record);
    }

    displayStreamRecord(record) {
        const streamContent = document.getElementById('stream-content');
        if (!streamContent) return;

        const recordElement = document.createElement('div');
        recordElement.className = `vscode-stream-record ${record.success ? 'success' : 'error'}`;

        const timestamp = new Date(record.timestamp).toLocaleTimeString();

        recordElement.innerHTML = `
            <div class="vscode-record-header">
                <span class="vscode-record-time">${timestamp}</span>
                <span class="vscode-record-source">${record.source}</span>
                <span class="vscode-record-status ${record.success ? 'success' : 'error'}">
                    <i class="codicon codicon-${record.success ? 'check' : 'error'}"></i>
                    ${record.success ? 'OK' : 'ERROR'}
                </span>
                <span class="vscode-record-latency">${record.latency}ms</span>
            </div>
            <div class="vscode-record-data">
                <pre><code>${JSON.stringify(record.metadata, null, 2)}</code></pre>
            </div>
        `;

        // Add to top of stream
        if (streamContent.firstChild && streamContent.firstChild.className !== 'vscode-stream-message') {
            streamContent.insertBefore(recordElement, streamContent.firstChild);
        } else {
            streamContent.innerHTML = '';
            streamContent.appendChild(recordElement);
        }

        // Keep only last 50 records visible
        const records = streamContent.querySelectorAll('.vscode-stream-record');
        if (records.length > 50) {
            records[records.length - 1].remove();
        }

        // Auto-scroll to top
        streamContent.scrollTop = 0;
    }

    updateMetrics() {
        const now = Date.now();
        const recentRecords = this.dataBuffer.filter(record =>
            now - new Date(record.timestamp).getTime() < 1000
        );

        // Calculate throughput
        this.metrics.throughputPerSecond = recentRecords.length;

        // Calculate average latency
        if (this.dataBuffer.length > 0) {
            const totalLatency = this.dataBuffer.reduce((sum, record) => sum + record.latency, 0);
            this.metrics.averageLatency = Math.round(totalLatency / this.dataBuffer.length);
        }

        // Calculate error rate
        const recentErrors = this.dataBuffer.filter(record => !record.success).length;
        this.metrics.errorRate = this.dataBuffer.length > 0
            ? Math.round((recentErrors / this.dataBuffer.length) * 100)
            : 0;
    }

    updateUI() {
        // Update metric cards
        document.getElementById('total-records').textContent = this.metrics.totalRecords.toLocaleString();
        document.getElementById('throughput').textContent = this.metrics.throughputPerSecond;
        document.getElementById('latency').textContent = `${this.metrics.averageLatency}ms`;
        document.getElementById('error-rate').textContent = `${this.metrics.errorRate}%`;
        document.getElementById('stream-rate').textContent = this.metrics.throughputPerSecond;

        // Update charts (simplified visualization)
        this.updateCharts();
    }

    updateCharts() {
        // Simple ASCII-style charts for authenticity
        this.updateThroughputChart();
        this.updateSourcesChart();
    }

    updateThroughputChart() {
        const canvas = document.getElementById('throughput-chart');
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#1e1e1e';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Draw grid
        ctx.strokeStyle = '#37373d';
        ctx.lineWidth = 1;

        // Horizontal grid lines
        for (let i = 0; i <= 10; i++) {
            const y = (canvas.height / 10) * i;
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(canvas.width, y);
            ctx.stroke();
        }

        // Vertical grid lines
        for (let i = 0; i <= 20; i++) {
            const x = (canvas.width / 20) * i;
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x, canvas.height);
            ctx.stroke();
        }

        // Draw throughput line
        ctx.strokeStyle = '#007acc';
        ctx.lineWidth = 2;
        ctx.beginPath();

        const dataPoints = this.getRecentThroughputData();
        dataPoints.forEach((value, index) => {
            const x = (canvas.width / dataPoints.length) * index;
            const y = canvas.height - (value / 10) * canvas.height; // Normalize to chart height

            if (index === 0) {
                ctx.moveTo(x, y);
            } else {
                ctx.lineTo(x, y);
            }
        });

        ctx.stroke();

        // Draw labels
        ctx.fillStyle = '#cccccc';
        ctx.font = '12px var(--vscode-font-code)';
        ctx.fillText('0', 5, canvas.height - 5);
        ctx.fillText('10/s', 5, 15);
        ctx.fillText('Now', canvas.width - 30, canvas.height - 5);
    }

    updateSourcesChart() {
        const canvas = document.getElementById('sources-chart');
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#1e1e1e';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Count records by source
        const sourceCounts = {};
        this.dataSources.forEach(source => sourceCounts[source] = 0);

        this.dataBuffer.forEach(record => {
            sourceCounts[record.source] = (sourceCounts[record.source] || 0) + 1;
        });

        // Draw pie chart
        const centerX = canvas.width / 2;
        const centerY = canvas.height / 2;
        const radius = Math.min(centerX, centerY) - 20;

        const total = Object.values(sourceCounts).reduce((sum, count) => sum + count, 0);
        const colors = ['#007acc', '#28a745', '#ffc107', '#dc3545', '#6f42c1'];

        let currentAngle = 0;
        Object.entries(sourceCounts).forEach(([source, count], index) => {
            if (count === 0) return;

            const sliceAngle = (count / total) * 2 * Math.PI;

            ctx.fillStyle = colors[index % colors.length];
            ctx.beginPath();
            ctx.moveTo(centerX, centerY);
            ctx.arc(centerX, centerY, radius, currentAngle, currentAngle + sliceAngle);
            ctx.closePath();
            ctx.fill();

            // Add label
            const labelAngle = currentAngle + sliceAngle / 2;
            const labelX = centerX + Math.cos(labelAngle) * (radius * 0.7);
            const labelY = centerY + Math.sin(labelAngle) * (radius * 0.7);

            ctx.fillStyle = '#ffffff';
            ctx.font = '10px var(--vscode-font-code)';
            ctx.textAlign = 'center';
            ctx.fillText(count.toString(), labelX, labelY);

            currentAngle += sliceAngle;
        });

        // Draw legend
        ctx.textAlign = 'left';
        Object.entries(sourceCounts).forEach(([source, count], index) => {
            const y = 20 + index * 15;

            ctx.fillStyle = colors[index % colors.length];
            ctx.fillRect(canvas.width - 120, y - 8, 12, 12);

            ctx.fillStyle = '#cccccc';
            ctx.fillText(`${source} (${count})`, canvas.width - 105, y);
        });
    }

    getRecentThroughputData() {
        // Generate sample throughput data for visualization
        const data = [];
        const now = Date.now();

        for (let i = 19; i >= 0; i--) {
            const timestamp = now - (i * 1000); // 1 second intervals
            const recordsInSecond = this.dataBuffer.filter(record => {
                const recordTime = new Date(record.timestamp).getTime();
                return recordTime >= timestamp - 500 && recordTime < timestamp + 500;
            }).length;

            data.push(recordsInSecond);
        }

        return data;
    }

    clearData() {
        this.dataBuffer = [];
        this.metrics = {
            totalRecords: 0,
            averageLatency: 0,
            errorRate: 0,
            throughputPerSecond: 0
        };

        document.getElementById('stream-content').innerHTML =
            '<div class="vscode-stream-message">Data cleared. Click "Start Stream" to begin receiving live data...</div>';

        this.updateUI();
    }

    filterDataSource(source) {
        // Filter stream display based on selected source
        const records = document.querySelectorAll('.vscode-stream-record');
        records.forEach(record => {
            const recordSource = record.querySelector('.vscode-record-source').textContent;
            record.style.display = source === 'all' || recordSource === source ? 'block' : 'none';
        });
    }

    updateChartTimeframe(timeframe) {
        // Update chart data based on timeframe
        console.log(`Updating charts for timeframe: ${timeframe}`);
        this.updateCharts();
    }

    startHeartbeat() {
        // Update UI every second even when not streaming
        setInterval(() => {
            if (this.isStreaming) {
                this.updateUI();
            }
        }, 1000);
    }

    // Public API
    showDashboard() {
        const dashboard = document.getElementById('data-dashboard');
        if (dashboard) {
            // Hide other content
            document.querySelectorAll('.vscode-editor-content > *').forEach(el => {
                if (el.id !== 'data-dashboard') {
                    el.style.display = 'none';
                }
            });

            dashboard.style.display = 'block';

            // Update metrics
            this.updateUI();
        }
    }

    hideDashboard() {
        const dashboard = document.getElementById('data-dashboard');
        if (dashboard) {
            dashboard.style.display = 'none';

            // Show other content
            document.querySelectorAll('.vscode-editor-content > *').forEach(el => {
                if (el.id !== 'data-dashboard') {
                    el.style.display = '';
                }
            });
        }
    }

    // Subscribe to data events
    subscribe(callback) {
        this.subscribers.add(callback);
        return () => this.subscribers.delete(callback);
    }

    // Notify subscribers of new data
    notifySubscribers(record) {
        this.subscribers.forEach(callback => {
            try {
                callback(record);
            } catch (error) {
                console.error('Subscriber error:', error);
            }
        });
    }
}

// Global instance
window.dataStreamDashboard = null;

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        window.dataStreamDashboard = new DataStreamDashboard();
        console.log('📊 Data Stream Dashboard initialized!');
    }, 500);
});