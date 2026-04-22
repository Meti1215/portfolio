document.addEventListener('DOMContentLoaded', () => {
    // 1. Set current year in footer
    document.getElementById('year').textContent = new Date().getFullYear();

    // 2. Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');
    const navLinksItems = document.querySelectorAll('.nav-links li a');

    mobileMenuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const icon = mobileMenuBtn.querySelector('i');
        if (navLinks.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });

    // Close mobile menu when a link is clicked
    navLinksItems.forEach(item => {
        item.addEventListener('click', () => {
            navLinks.classList.remove('active');
            mobileMenuBtn.querySelector('i').classList.remove('fa-times');
            mobileMenuBtn.querySelector('i').classList.add('fa-bars');
        });
    });

    // 3. Scroll Animations (Intersection Observer)
    const fadeElements = document.querySelectorAll('.fade-in, .fade-in-up, .slide-in-right');

    const appearOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const appearOnScroll = new IntersectionObserver(function (entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('appear');
                observer.unobserve(entry.target);
            }
        });
    }, appearOptions);

    fadeElements.forEach(element => {
        appearOnScroll.observe(element);
    });

    // Navbar Background on scroll
    const header = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.5)';
            header.style.background = 'rgba(5, 5, 7, 0.95)';
        } else {
            header.style.boxShadow = 'none';
            header.style.background = 'rgba(10, 10, 14, 0.85)';
        }
    });

    // 4. Fetch GitHub Projects
    const projectsContainer = document.getElementById('github-projects');
    const username = 'Meti1215';

    async function fetchGitHubProjects() {
        try {
            const response = await fetch(`https://api.github.com/users/${username}/repos?sort=updated`);

            if (!response.ok) {
                throw new Error('Failed to fetch projects');
            }

            const repos = await response.json();

            // Filter out 'lab1' as requested
            const filteredRepos = repos.filter(repo => repo.name.toLowerCase() !== 'lab1');

            projectsContainer.innerHTML = ''; // Clear loader

            if (filteredRepos.length === 0) {
                projectsContainer.innerHTML = '<p class="text-center" style="grid-column: 1/-1;">No projects found at the moment.</p>';
                return;
            }

            filteredRepos.forEach((repo, index) => {
                // Determine animation delay
                const delay = (index % 3) * 0.2;

                const card = document.createElement('div');
                card.className = 'project-card fade-in-up appear';
                card.style.transitionDelay = `${delay}s`;

                // Description can be null
                const description = repo.description ? repo.description : 'A structural software project developed by Meti Mengistu.';

                // Language can be null
                const language = repo.language ? `<span class="tag">${repo.language}</span>` : '';

                card.innerHTML = `
                    <div class="project-header">
                        <i class="far fa-folder"></i>
                        <div class="project-links">
                            <a href="${repo.html_url}" target="_blank" aria-label="GitHub Repository"><i class="fab fa-github"></i></a>
                            ${repo.homepage ? `<a href="${repo.homepage}" target="_blank" aria-label="Live Demo" style="margin-left: 10px;"><i class="fas fa-external-link-alt"></i></a>` : ''}
                        </div>
                    </div>
                    <div class="project-body">
                        <h3>${repo.name}</h3>
                        <p>${description}</p>
                    </div>
                    <div class="project-footer">
                        ${language}
                    </div>
                `;

                projectsContainer.appendChild(card);

                // Observe dynamic elements
                appearOnScroll.observe(card);
            });

        } catch (error) {
            console.error('Error fetching GitHub repos:', error);
            projectsContainer.innerHTML = `
                <div style="grid-column: 1/-1; text-align: center;">
                    <p style="color: #ff5555;"><i class="fas fa-exclamation-circle"></i> Failed to load projects from GitHub API. You might have hit the rate limit. Please try again later or visit my GitHub profile directly.</p>
                    <a href="https://github.com/${username}" target="_blank" class="btn btn-outline" style="margin-top: 1rem;">View GitHub Profile</a>
                </div>
            `;
        }
    }

    // Call the function
    fetchGitHubProjects();
});
