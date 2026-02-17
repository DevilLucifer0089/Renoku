// Single Page Application (SPA) functionality
document.addEventListener('DOMContentLoaded', function() {
    // Content mapping for all subheadings
    const contentMap = {
        // Git and GitHub section
        'welcome-git': 'content/welcome-git.html',
        'git-github': 'content/git-github.html',
        'terminology': 'content/terminology.html',
        'behind-scenes': 'content/behind-scenes.html',
        'branches': 'content/branches.html',
        'diff-stash': 'content/diff-stash.html',
        'history': 'content/history.html',
        'collaborate': 'content/collaborate.html',
        
        // Python section
        'python-basics': 'content/python-basics.html',
        'data-types': 'content/data-types.html',
        'control-flow': 'content/control-flow.html',
        'functions': 'content/functions.html',
        'oop': 'content/oops.html',
        'modules': 'content/modules.html',
        
        // HTML section
        'html-intro': 'content/html-intro.html',
        'emmet': 'content/emmet.html',
        'common-tags': 'content/common-tags.html',
        'forms': 'content/forms.html',
        'semantic': 'content/semantic.html',
        
        // CSS section
        'css-basics': 'content/css-basics.html',
        'selectors': 'content/selectors.html',
        'box-model': 'content/box-model.html',
        'flexbox': 'content/flexbox.html',
        'grid': 'content/grid.html',
        'responsive': 'content/responsive.html',
        
        // JavaScript section
        'js-basics': 'content/js-basics.html',
        'dom': 'content/dom.html',
        'events': 'content/events.html',
        'async': 'content/async.html',
        'es6': 'content/es6.html',
        'apis': 'content/apis.html',
        
        // MySQL section
        'sql-basics': 'content/sql-basics.html',
        'queries': 'content/queries.html',
        'joins': 'content/joins.html',
        'indexes': 'content/indexes.html',
        'stored-procedures': 'content/stored-procedures.html',
        'triggers': 'content/triggers.html',
        
        // Django section
        'django-intro': 'content/django-intro.html',
        'jinja': 'content/jinja.html',
        'tailwind': 'content/tailwind.html',
        'models': 'content/models.html',
        'forms-relationships': 'content/forms-relationships.html'
    };

    // Get the content container
    const contentContainer = document.getElementById('content-container');
    
    // Function to load content dynamically
    function loadContent(contentId) {
        const contentFile = contentMap[contentId];
        
        if (!contentFile) {
            console.error('Content not found for:', contentId);
            return;
        }

        // Show loading indicator
        contentContainer.innerHTML = '<div class="loading">Loading content...</div>';
        
        // Fetch the content
        fetch(contentFile)
            .then(response => {
                if (!response.ok) {
                    throw new Error('Content not found');
                }
                return response.text();
            })
            .then(html => {
                // Replace the content
                contentContainer.innerHTML = html;
                
                // Update active navigation item
                updateActiveNavItem(contentId);
                
                // Scroll to top of content
                contentContainer.scrollIntoView({ behavior: 'smooth' });
            })
            .catch(error => {
                console.error('Error loading content:', error);
                contentContainer.innerHTML = `
                    <div class="error-message">
                        <h2>Content Not Available</h2>
                        <p>The requested content is not available at the moment.</p>
                        <p>Error: ${error.message}</p>
                    </div>
                `;
            });
    }

    // Function to update active navigation item
    function updateActiveNavItem(contentId) {
        // Remove active class from all nav items
        document.querySelectorAll('.nav-section, .sub-menu a').forEach(item => {
            item.classList.remove('active');
        });
        
        // Add active class to current item
        const activeLink = document.querySelector(`a[href="#${contentId}"]`);
        if (activeLink) {
            activeLink.classList.add('active');
            // Also activate parent section if it's a sub-menu item
            const parentSection = activeLink.closest('.nav-section');
            if (parentSection) {
                parentSection.classList.add('active');
            }
        }
    }

    // Function to handle navigation clicks
    function handleNavigationClick(event) {
        event.preventDefault();
        
        const href = event.target.getAttribute('href');
        if (href && href.startsWith('#')) {
            const contentId = href.substring(1); // Remove the # symbol
            if (!contentId) {
                // Ignore empty hashes like href="#"
                return;
            }
            
            // Load the content (special-case Getting Started)
            if (contentId === 'getting-started') {
                loadDefaultContent();
            } else {
                loadContent(contentId);
            }

            // Update URL without page reload
            history.pushState({ contentId: contentId }, '', `#${contentId}`);
        }
    }

    // Add click event listeners to all navigation links
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', handleNavigationClick);
    });

    // Handle browser back/forward buttons
    window.addEventListener('popstate', function(event) {
        if (event.state && event.state.contentId) {
            if (event.state.contentId === 'getting-started') {
                loadDefaultContent();
            } else {
                loadContent(event.state.contentId);
            }
        } else {
            // Load default content (Getting Started)
            loadDefaultContent();
        }
    });

    // Function to load default content
    function loadDefaultContent() {
        contentContainer.innerHTML = `
            <div class="welcome-section">
                <h1 id="getting-started">Getting Started</h1>
                <p>Reading the docs is a great way to learn. Whether it's a new technology, programming language, or framework, delving into the docs helps you gain in-depth knowledge and insights.</p>
                <p>We have designed this website so that you can develop the habit to read from the docs. In future, our attempt is to provide you guide with all videos so that you can learn directly from docs and get all information in one place.</p>
                <p>No need to make notes or write down anything. Just read the docs.</p>
            </div>

            <div class="content-section">
                <h2>Maximize Your Learning</h2>
                
                <h3>Read Actively:</h3>
                <ul>
                    <li><strong>Take Your Time:</strong> Don't rush through the content. Take the time to understand each section thoroughly.</li>
                    <li><strong>Highlight Key Points:</strong> If you find something important, highlight it or make a note of it for future reference.</li>
                </ul>

                <h3>Practice What You Learn</h3>
                <ul>
                    <li><strong>Hands-On Practice:</strong> Try out code examples and exercises as you read through the documentation. This will help reinforce your understanding.</li>
                    <li><strong>Build Projects:</strong> Apply what you've learned by building small projects or components. This practical application is crucial for mastering new skills.</li>
                </ul>

                <h3>Utilize Additional Resources</h3>
                <ul>
                    <li><strong>Cross-Reference:</strong> If a topic is unclear, look for additional resources like blogs, videos, or forums for different explanations and perspectives.</li>
                    <li><strong>Ask Questions:</strong> Don't hesitate to ask questions in our community or seek help from peers if you encounter any difficulties.</li>
                </ul>

                <h3>Stay Organized</h3>
                <ul>
                    <li><strong>Bookmark Important Sections:</strong> Use bookmarks to keep track of important sections or topics you may want to revisit.</li>
                    <li><strong>Use the Search Feature:</strong> Make use of the search functionality to quickly find specific information.</li>
                </ul>

                <h3>Engage with the Community</h3>
                <ul>
                    <li><strong>Join Discussions:</strong> Participate in community discussions and forums to share knowledge and gain insights from others.</li>
                    <li><strong>Contribute:</strong> If you find any errors or have suggestions for improvements, consider contributing to the docs to help others.</li>
                </ul>

                <p>By following these tips, you can maximize your learning experience and make the most out of the documentation provided. Happy learning!</p>
            </div>

            <div class="content-section">
                <h2>Start your journey with Code Craft</h2>
                <p>All of our courses are available on codecraft.com. Feel free to check them out.</p>
            </div>
        `;
        // Mark Getting Started as active in the nav
        updateActiveNavItem('getting-started');
        // Ensure URL reflects the section
        if (window.location.hash !== '#getting-started') {
            history.replaceState({ contentId: 'getting-started' }, '', '#getting-started');
        }
    }

    // Check if there's a hash in the URL on page load
    if (window.location.hash) {
        const contentId = window.location.hash.substring(1);
        if (contentId === 'getting-started') {
            loadDefaultContent();
        } else {
            loadContent(contentId);
        }
    } else {
        // Load default content
        loadDefaultContent();
    }

    // Add CSS for loading and error states
    const style = document.createElement('style');
    style.textContent = `
        .loading {
            text-align: center;
            padding: 50px;
            font-size: 18px;
            color: #666;
        }
        
        .error-message {
            text-align: center;
            padding: 50px;
            color: #e74c3c;
        }
        
        .error-message h2 {
            color: #c0392b;
            margin-bottom: 20px;
        }
        
        .nav-section.active {
            background-color: #e8f4f8;
        }
        
        .sub-menu a.active {
            color: #ff6b35;
            font-weight: 500;
        }
    `;
    document.head.appendChild(style);

    console.log('SPA functionality loaded successfully!');

    // Global search: find first matching nav item and navigate
    const searchInput = document.getElementById('global-search');
    if (searchInput) {
        searchInput.addEventListener('keydown', function(e) {
            if (e.key === 'Enter') {
                const query = searchInput.value.trim().toLowerCase();
                if (!query) return;

                // Collect all nav links with hashes
                const links = Array.from(document.querySelectorAll('.sub-menu a[href^="#"], .sidebar-header a[href^="#"]'));
                // Try to find best match: startsWith, then includes
                let match = links.find(a => a.textContent.trim().toLowerCase().startsWith(query));
                if (!match) {
                    match = links.find(a => a.textContent.trim().toLowerCase().includes(query));
                }

                if (match) {
                    const href = match.getAttribute('href');
                    const contentId = href.substring(1);
                    if (contentId === 'getting-started') {
                        loadDefaultContent();
                    } else {
                        loadContent(contentId);
                    }
                    history.pushState({ contentId }, '', href);
                } else {
                    // Brief feedback with a non-intrusive flash
                    const original = searchInput.placeholder;
                    searchInput.placeholder = 'No matches found';
                    searchInput.value = '';
                    setTimeout(() => {
                        searchInput.placeholder = original;
                    }, 1200);
                }
            }
        });
    }
});

