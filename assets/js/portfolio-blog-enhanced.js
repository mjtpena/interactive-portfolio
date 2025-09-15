/**
 * Portfolio Blog Enhancement
 * Integrates blog functionality with VS Code interface and portfolio features
 * Created for Michael John Peña's Interactive Portfolio
 */

class PortfolioBlogEnhanced {
    constructor() {
        this.blogPosts = [];
        this.projects = [];
        this.talks = [];
        this.filteredPosts = [];
        this.currentFilter = 'all';
        this.searchQuery = '';
        this.sortBy = 'date-desc';
        this.categories = new Set();
        this.tags = new Set();
        this.init();
    }

    init() {
        this.loadBlogData();
        this.loadPortfolioData();
        this.setupUI();
        this.setupEventListeners();
        this.renderBlogExplorer();
        this.renderPortfolioSections();
    }

    loadBlogData() {
        // Extract blog data from existing Hugo-generated content
        // This works with the existing blog/list.html template
        this.blogPosts = [];

        // Check if we're on a blog page with existing post data
        const existingPosts = document.querySelectorAll('.vscode-post-block, .vscode-search-result');

        existingPosts.forEach((postElement, index) => {
            const linkElement = postElement.querySelector('a');
            const titleElement = postElement.querySelector('.vscode-result-title a') || linkElement;

            if (titleElement) {
                const post = {
                    title: titleElement.textContent.trim(),
                    url: titleElement.href,
                    date: this.extractDateFromElement(postElement),
                    tags: this.extractTagsFromElement(postElement),
                    category: this.categorizePost(titleElement.textContent),
                    excerpt: this.extractExcerptFromElement(postElement),
                    readTime: this.extractReadTimeFromElement(postElement) || 5
                };
                this.blogPosts.push(post);
            }
        });

        // If no existing posts found, we're probably not on blog page
        if (this.blogPosts.length === 0) {
            // Add some sample data for portfolio sections
            this.addSampleBlogData();
        }

        // Extract categories and tags
        this.blogPosts.forEach(post => {
            this.categories.add(post.category);
            post.tags.forEach(tag => this.tags.add(tag));
        });

        this.filteredPosts = [...this.blogPosts];
    }

    extractDateFromElement(element) {
        const dateElement = element.querySelector('.vscode-result-date') ||
                           element.querySelector('[data-year]');
        if (dateElement) {
            return dateElement.textContent.trim() || dateElement.dataset.year + '-01-01';
        }
        return new Date().toISOString().split('T')[0];
    }

    extractTagsFromElement(element) {
        const tagsElement = element.querySelector('.vscode-result-tags');
        if (tagsElement) {
            return tagsElement.textContent.split(',').map(tag => tag.trim());
        }
        return [];
    }

    extractExcerptFromElement(element) {
        const summaryElement = element.querySelector('.token.string');
        if (summaryElement && summaryElement.textContent.includes('"')) {
            return summaryElement.textContent.replace(/"/g, '').trim();
        }
        return 'Technical blog post covering development, cloud, and data engineering topics.';
    }

    extractReadTimeFromElement(element) {
        const readTimeMatch = element.textContent.match(/(\d+)\s*min/i);
        return readTimeMatch ? parseInt(readTimeMatch[1]) : null;
    }

    categorizePost(title) {
        const lowerTitle = title.toLowerCase();
        if (lowerTitle.includes('ai') || lowerTitle.includes('openai') || lowerTitle.includes('ml') || lowerTitle.includes('claude')) {
            return 'AI & Machine Learning';
        } else if (lowerTitle.includes('azure') || lowerTitle.includes('cloud') || lowerTitle.includes('functions')) {
            return 'Cloud Platforms';
        } else if (lowerTitle.includes('data') || lowerTitle.includes('kafka') || lowerTitle.includes('sql')) {
            return 'Data Engineering';
        } else if (lowerTitle.includes('tdd') || lowerTitle.includes('typescript') || lowerTitle.includes('next.js') || lowerTitle.includes('javascript')) {
            return 'Development';
        } else if (lowerTitle.includes('productivity') || lowerTitle.includes('career') || lowerTitle.includes('management')) {
            return 'Career & Productivity';
        }
        return 'Technology';
    }

    addSampleBlogData() {
        // Only add sample data if we don't have real blog data
        this.blogPosts = [
            {
                title: "54+ Technical Blog Posts Available",
                date: "2024-09-21",
                tags: ["Blog", "Technical Writing"],
                category: "Portfolio",
                url: "/blog/",
                excerpt: "Explore my comprehensive collection of technical blog posts covering AI, data engineering, cloud platforms, and more.",
                readTime: 2,
                featured: true
            }
        ];
    }

    loadPortfolioData() {
        this.projects = [
            {
                title: "Data and AI Director @ Playtime Solutions",
                status: "active",
                type: "leadership",
                description: "Leading data engineering and AI initiatives for enterprise solutions.",
                technologies: ["Azure", "Data Engineering", "AI/ML", "Leadership"],
                url: "https://www.playtimesolutions.com.au/",
                featured: true
            },
            {
                title: "Microsoft Azure MVP",
                status: "active",
                type: "recognition",
                description: "Microsoft Most Valuable Professional for Azure contributions.",
                technologies: ["Azure", "Cloud", "Community"],
                url: "https://mvp.microsoft.com/en-US/MVP/profile/1ecd6371-e357-e511-810a-c4346bac0abc",
                featured: true
            },
            {
                title: "Azure Data Fundamentals @ O'Reilly",
                status: "active",
                type: "education",
                description: "Author of Azure Data Fundamentals course content.",
                technologies: ["Azure", "Data", "Education"],
                featured: true
            },
            {
                title: "Solo Contracting @ Datachain Consulting",
                status: "archived",
                type: "business",
                description: "Independent consulting practice specializing in blockchain and data solutions.",
                technologies: ["Blockchain", "Data Engineering", "Consulting"],
                url: "https://datachain.consulting/"
            },
            {
                title: "Cloud Analytics with Microsoft Azure (Book)",
                status: "completed",
                type: "publication",
                description: "Technical book on cloud analytics solutions using Azure services.",
                technologies: ["Azure", "Analytics", "Cloud"],
                url: "https://www.packtpub.com/product/cloud-analytics-with-microsoft-azure-second-edition/9781800202436"
            }
        ];

        this.talks = [
            {
                title: "Microsoft AI Tour Sydney",
                date: "2024-11-01",
                status: "upcoming",
                topics: ["RAG workflow", "Enterprise AI Architecture"],
                type: "conference"
            },
            {
                title: "Big Data Days 2024",
                date: "2024-10-15",
                status: "upcoming",
                topics: ["Vector Databases", "AI-Powered Transformation"],
                type: "conference"
            },
            {
                title: "Global Azure Bootcamp 2023 - Azure OpenAI",
                date: "2023-05-20",
                status: "completed",
                url: "https://www.youtube.com/live/Xy7hQ8iavts?si=GFcENZogcyPqMLTD&t=1750",
                type: "bootcamp"
            }
        ];
    }

    setupUI() {
        this.createBlogNavigationUI();
        this.createPortfolioOverview();
        this.createProjectShowcase();
        this.createTimelineView();
    }

    createBlogNavigationUI() {
        // Add blog navigation to the VS Code sidebar
        const explorerContent = document.querySelector('.vscode-file-tree');
        if (!explorerContent) return;

        // Create blog section
        const blogSection = document.createElement('div');
        blogSection.className = 'vscode-portfolio-section';
        blogSection.innerHTML = `
            <div class="vscode-section-header" data-expandable="true">
                <i class="codicon codicon-chevron-down vscode-expand-icon"></i>
                <i class="codicon codicon-book vscode-file-icon"></i>
                <span class="vscode-section-title">Blog Posts</span>
                <span class="vscode-section-count">(${this.blogPosts.length})</span>
            </div>
            <div class="vscode-section-content">
                <div class="vscode-blog-controls">
                    <input type="text" class="vscode-search-input" id="blog-search" placeholder="Search posts...">
                    <select class="vscode-filter-select" id="blog-category-filter">
                        <option value="all">All Categories</option>
                        ${Array.from(this.categories).map(cat => `<option value="${cat}">${cat}</option>`).join('')}
                    </select>
                    <select class="vscode-sort-select" id="blog-sort">
                        <option value="date-desc">Newest First</option>
                        <option value="date-asc">Oldest First</option>
                        <option value="title-asc">A-Z</option>
                        <option value="readtime-asc">Quick Reads</option>
                    </select>
                </div>
                <div class="vscode-blog-list" id="blog-posts-list"></div>
            </div>
        `;

        explorerContent.appendChild(blogSection);
    }

    createPortfolioOverview() {
        const explorerContent = document.querySelector('.vscode-file-tree');
        if (!explorerContent) return;

        const portfolioSection = document.createElement('div');
        portfolioSection.className = 'vscode-portfolio-section';
        portfolioSection.innerHTML = `
            <div class="vscode-section-header" data-expandable="true">
                <i class="codicon codicon-chevron-down vscode-expand-icon"></i>
                <i class="codicon codicon-briefcase vscode-file-icon"></i>
                <span class="vscode-section-title">Portfolio</span>
            </div>
            <div class="vscode-section-content">
                <div class="vscode-portfolio-quick-stats">
                    <div class="vscode-stat-item">
                        <span class="vscode-stat-value">${this.blogPosts.length}</span>
                        <span class="vscode-stat-label">Blog Posts</span>
                    </div>
                    <div class="vscode-stat-item">
                        <span class="vscode-stat-value">${this.projects.filter(p => p.status === 'active').length}</span>
                        <span class="vscode-stat-label">Active Projects</span>
                    </div>
                    <div class="vscode-stat-item">
                        <span class="vscode-stat-value">${this.talks.length}</span>
                        <span class="vscode-stat-label">Talks Given</span>
                    </div>
                </div>
                <div class="vscode-portfolio-actions">
                    <button class="vscode-action-btn" id="view-resume">
                        <i class="codicon codicon-file-text"></i>
                        View Resume
                    </button>
                    <button class="vscode-action-btn" id="contact-me">
                        <i class="codicon codicon-mail"></i>
                        Contact Me
                    </button>
                    <button class="vscode-action-btn" id="view-timeline">
                        <i class="codicon codicon-timeline"></i>
                        Career Timeline
                    </button>
                </div>
            </div>
        `;

        explorerContent.appendChild(portfolioSection);
    }

    createProjectShowcase() {
        const explorerContent = document.querySelector('.vscode-file-tree');
        if (!explorerContent) return;

        const projectsSection = document.createElement('div');
        projectsSection.className = 'vscode-portfolio-section';
        projectsSection.innerHTML = `
            <div class="vscode-section-header" data-expandable="true">
                <i class="codicon codicon-chevron-down vscode-expand-icon"></i>
                <i class="codicon codicon-rocket vscode-file-icon"></i>
                <span class="vscode-section-title">Projects</span>
            </div>
            <div class="vscode-section-content">
                <div class="vscode-project-filters">
                    <button class="vscode-filter-btn active" data-filter="all">All</button>
                    <button class="vscode-filter-btn" data-filter="active">Active</button>
                    <button class="vscode-filter-btn" data-filter="featured">Featured</button>
                </div>
                <div class="vscode-projects-list" id="projects-list"></div>
            </div>
        `;

        explorerContent.appendChild(projectsSection);
    }

    createTimelineView() {
        // Create timeline overlay that can be shown on demand
        const timelineOverlay = document.createElement('div');
        timelineOverlay.className = 'portfolio-timeline-overlay';
        timelineOverlay.id = 'timeline-overlay';
        timelineOverlay.innerHTML = `
            <div class="portfolio-timeline-content">
                <div class="portfolio-timeline-header">
                    <h2>Career Timeline</h2>
                    <button class="portfolio-close-btn" id="close-timeline">
                        <i class="codicon codicon-close"></i>
                    </button>
                </div>
                <div class="portfolio-timeline" id="career-timeline"></div>
            </div>
        `;
        document.body.appendChild(timelineOverlay);
    }

    setupEventListeners() {
        // Blog search and filters
        document.addEventListener('input', (e) => {
            if (e.target.id === 'blog-search') {
                this.searchQuery = e.target.value.toLowerCase();
                this.filterAndRenderBlogPosts();
            }
        });

        document.addEventListener('change', (e) => {
            if (e.target.id === 'blog-category-filter') {
                this.currentFilter = e.target.value;
                this.filterAndRenderBlogPosts();
            } else if (e.target.id === 'blog-sort') {
                this.sortBy = e.target.value;
                this.filterAndRenderBlogPosts();
            }
        });

        // Portfolio actions
        document.addEventListener('click', (e) => {
            if (e.target.closest('#view-resume')) {
                this.showResume();
            } else if (e.target.closest('#contact-me')) {
                this.showContactForm();
            } else if (e.target.closest('#view-timeline')) {
                this.showTimeline();
            } else if (e.target.closest('#close-timeline')) {
                document.getElementById('timeline-overlay').style.display = 'none';
            }
        });

        // Project filters
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('vscode-filter-btn')) {
                document.querySelectorAll('.vscode-filter-btn').forEach(btn => btn.classList.remove('active'));
                e.target.classList.add('active');
                this.renderProjects(e.target.dataset.filter);
            }
        });

        // Expandable sections
        document.addEventListener('click', (e) => {
            if (e.target.closest('[data-expandable]')) {
                const header = e.target.closest('.vscode-section-header');
                const content = header.nextElementSibling;
                const icon = header.querySelector('.vscode-expand-icon');

                if (content.style.display === 'none') {
                    content.style.display = 'block';
                    icon.classList.remove('codicon-chevron-right');
                    icon.classList.add('codicon-chevron-down');
                } else {
                    content.style.display = 'none';
                    icon.classList.remove('codicon-chevron-down');
                    icon.classList.add('codicon-chevron-right');
                }
            }
        });
    }

    filterAndRenderBlogPosts() {
        this.filteredPosts = this.blogPosts.filter(post => {
            const matchesSearch = !this.searchQuery ||
                post.title.toLowerCase().includes(this.searchQuery) ||
                post.excerpt.toLowerCase().includes(this.searchQuery) ||
                post.tags.some(tag => tag.toLowerCase().includes(this.searchQuery));

            const matchesCategory = this.currentFilter === 'all' || post.category === this.currentFilter;

            return matchesSearch && matchesCategory;
        });

        // Sort posts
        this.filteredPosts.sort((a, b) => {
            switch (this.sortBy) {
                case 'date-desc':
                    return new Date(b.date) - new Date(a.date);
                case 'date-asc':
                    return new Date(a.date) - new Date(b.date);
                case 'title-asc':
                    return a.title.localeCompare(b.title);
                case 'readtime-asc':
                    return a.readTime - b.readTime;
                default:
                    return 0;
            }
        });

        this.renderBlogPosts();
    }

    renderBlogPosts() {
        const blogList = document.getElementById('blog-posts-list');
        if (!blogList) return;

        blogList.innerHTML = this.filteredPosts.map(post => `
            <div class="vscode-blog-item" data-url="${post.url}">
                <div class="vscode-blog-header">
                    <i class="codicon codicon-${post.featured ? 'star-full' : 'file-text'} vscode-file-icon"></i>
                    <span class="vscode-blog-title">${post.title}</span>
                    ${post.featured ? '<span class="vscode-featured-badge">⭐</span>' : ''}
                </div>
                <div class="vscode-blog-meta">
                    <span class="vscode-blog-date">${new Date(post.date).toLocaleDateString()}</span>
                    <span class="vscode-blog-category">${post.category}</span>
                    <span class="vscode-blog-readtime">${post.readTime}min</span>
                </div>
                <div class="vscode-blog-excerpt">${post.excerpt}</div>
                <div class="vscode-blog-tags">
                    ${post.tags.slice(0, 3).map(tag => `<span class="vscode-tag">${tag}</span>`).join('')}
                </div>
            </div>
        `).join('');

        // Add click listeners to blog items
        blogList.querySelectorAll('.vscode-blog-item').forEach(item => {
            item.addEventListener('click', () => {
                window.location.href = item.dataset.url;
            });
        });
    }

    renderBlogExplorer() {
        this.renderBlogPosts();
    }

    renderPortfolioSections() {
        this.renderProjects('all');
    }

    renderProjects(filter = 'all') {
        const projectsList = document.getElementById('projects-list');
        if (!projectsList) return;

        let filteredProjects = this.projects;
        if (filter !== 'all') {
            filteredProjects = this.projects.filter(project => {
                return filter === 'featured' ? project.featured : project.status === filter;
            });
        }

        projectsList.innerHTML = filteredProjects.map(project => `
            <div class="vscode-project-item" ${project.url ? `data-url="${project.url}"` : ''}>
                <div class="vscode-project-header">
                    <i class="codicon codicon-${this.getProjectIcon(project.type)} vscode-file-icon"></i>
                    <span class="vscode-project-title">${project.title}</span>
                    <span class="vscode-project-status ${project.status}">${project.status}</span>
                </div>
                <div class="vscode-project-description">${project.description}</div>
                <div class="vscode-project-tech">
                    ${project.technologies.map(tech => `<span class="vscode-tech-tag">${tech}</span>`).join('')}
                </div>
            </div>
        `).join('');

        // Add click listeners to project items
        projectsList.querySelectorAll('.vscode-project-item[data-url]').forEach(item => {
            item.addEventListener('click', () => {
                window.open(item.dataset.url, '_blank');
            });
        });
    }

    getProjectIcon(type) {
        const icons = {
            'leadership': 'organization',
            'recognition': 'star-full',
            'education': 'book',
            'business': 'briefcase',
            'publication': 'file-text',
            'default': 'repo'
        };
        return icons[type] || icons.default;
    }

    showResume() {
        // Create resume modal/overlay
        const resumeOverlay = document.createElement('div');
        resumeOverlay.className = 'portfolio-resume-overlay';
        resumeOverlay.innerHTML = `
            <div class="portfolio-resume-content">
                <div class="portfolio-resume-header">
                    <h2>Michael John Peña - Resume</h2>
                    <div class="portfolio-resume-actions">
                        <button class="portfolio-btn primary" id="download-resume">
                            <i class="codicon codicon-download"></i>
                            Download PDF
                        </button>
                        <button class="portfolio-close-btn" id="close-resume">
                            <i class="codicon codicon-close"></i>
                        </button>
                    </div>
                </div>
                <div class="portfolio-resume-body">
                    <div class="vscode-resume-section">
                        <h3>Professional Summary</h3>
                        <p>Technologist with background in Applications Development, Data Engineering, and Cloud Platforms. Passionate about emerging data technologies with proven leadership in AI and data initiatives.</p>
                    </div>
                    <div class="vscode-resume-section">
                        <h3>Current Role</h3>
                        <div class="vscode-experience-item">
                            <div class="vscode-exp-title">Data and AI Director</div>
                            <div class="vscode-exp-company">Playtime Solutions</div>
                            <div class="vscode-exp-period">2023 - Present</div>
                            <p>Leading data engineering and AI initiatives for enterprise solutions.</p>
                        </div>
                    </div>
                    <div class="vscode-resume-section">
                        <h3>Recognition</h3>
                        <ul>
                            <li>Microsoft Azure MVP (Most Valuable Professional)</li>
                            <li>Published Author - Azure Data Fundamentals</li>
                            <li>Technical Speaker at Microsoft Events</li>
                        </ul>
                    </div>
                </div>
            </div>
        `;

        document.body.appendChild(resumeOverlay);

        // Add event listeners
        document.getElementById('close-resume').addEventListener('click', () => {
            document.body.removeChild(resumeOverlay);
        });

        document.getElementById('download-resume').addEventListener('click', () => {
            // In a real implementation, this would trigger a PDF download
            alert('Resume download would be triggered here');
        });
    }

    showContactForm() {
        // Create contact form modal
        const contactOverlay = document.createElement('div');
        contactOverlay.className = 'portfolio-contact-overlay';
        contactOverlay.innerHTML = `
            <div class="portfolio-contact-content">
                <div class="portfolio-contact-header">
                    <h2>Get In Touch</h2>
                    <button class="portfolio-close-btn" id="close-contact">
                        <i class="codicon codicon-close"></i>
                    </button>
                </div>
                <div class="portfolio-contact-body">
                    <div class="portfolio-contact-methods">
                        <a href="mailto:michael@datachain.consulting" class="portfolio-contact-method">
                            <i class="codicon codicon-mail"></i>
                            <span>michael@datachain.consulting</span>
                        </a>
                        <a href="https://www.linkedin.com/in/michaeljohnpena/" target="_blank" class="portfolio-contact-method">
                            <i class="codicon codicon-person"></i>
                            <span>LinkedIn Profile</span>
                        </a>
                        <a href="https://outlook.office.com/bookwithme/user/223added151a49e2b74d1759ac409456@playtimesolutions.com.au?anonymous&ep=plink" target="_blank" class="portfolio-contact-method">
                            <i class="codicon codicon-calendar"></i>
                            <span>Book Office Hours</span>
                        </a>
                    </div>
                </div>
            </div>
        `;

        document.body.appendChild(contactOverlay);

        document.getElementById('close-contact').addEventListener('click', () => {
            document.body.removeChild(contactOverlay);
        });
    }

    showTimeline() {
        const timelineOverlay = document.getElementById('timeline-overlay');
        const timeline = document.getElementById('career-timeline');

        // Create timeline items
        const timelineEvents = [
            {
                year: '2024',
                title: 'Leveraging Azure OpenAI with Claude Dev',
                type: 'blog',
                description: 'Published comprehensive guide on AI-powered development tools'
            },
            {
                year: '2023',
                title: 'Data and AI Director',
                type: 'career',
                description: 'Leading data engineering and AI initiatives at Playtime Solutions'
            },
            {
                year: '2023',
                title: 'Microsoft AI Tour Speaker',
                type: 'speaking',
                description: 'Presenting on RAG workflows and enterprise AI architecture'
            },
            {
                year: '2022',
                title: 'Azure MVP Recognition',
                type: 'recognition',
                description: 'Recognized as Microsoft Most Valuable Professional for Azure contributions'
            },
            {
                year: '2021',
                title: 'Solo Consulting Practice',
                type: 'career',
                description: 'Founded Datachain Consulting focusing on blockchain and data solutions'
            }
        ];

        timeline.innerHTML = timelineEvents.map(event => `
            <div class="portfolio-timeline-item ${event.type}">
                <div class="portfolio-timeline-marker">
                    <span class="portfolio-timeline-year">${event.year}</span>
                </div>
                <div class="portfolio-timeline-content">
                    <h3>${event.title}</h3>
                    <p>${event.description}</p>
                </div>
            </div>
        `).join('');

        timelineOverlay.style.display = 'flex';
    }

    // Integration with existing features
    integrateWithCodingPlayground() {
        // Add blog post coding examples to playground challenges
        const blogCodingChallenges = this.blogPosts
            .filter(post => post.tags.includes('TDD') || post.tags.includes('JavaScript') || post.tags.includes('Python'))
            .map(post => ({
                title: `From Blog: ${post.title}`,
                difficulty: 'intermediate',
                description: `Practice concepts from the blog post: ${post.excerpt}`,
                blogUrl: post.url
            }));

        if (window.codingPlayground) {
            window.codingPlayground.addBlogChallenges(blogCodingChallenges);
        }
    }

    integrateWithAIAssistant() {
        // Add blog content to AI assistant knowledge base
        const blogKnowledge = this.blogPosts.map(post => ({
            title: post.title,
            content: post.excerpt,
            tags: post.tags,
            url: post.url,
            type: 'blog_post'
        }));

        if (window.aiAssistant) {
            window.aiAssistant.addKnowledgeBase('blog_posts', blogKnowledge);
        }
    }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    if (!window.portfolioBlogEnhanced) {
        window.portfolioBlogEnhanced = new PortfolioBlogEnhanced();

        // Integrate with existing features after a short delay
        setTimeout(() => {
            window.portfolioBlogEnhanced.integrateWithCodingPlayground();
            window.portfolioBlogEnhanced.integrateWithAIAssistant();
        }, 1000);
    }
});

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = PortfolioBlogEnhanced;
}