document.addEventListener('DOMContentLoaded', () => {
    // Mobile Navigation
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
        });

        // Close mobile menu when clicking on a link
        document.querySelectorAll('.nav-menu a').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
            });
        });

        // Close mobile menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
            }
        });
    }

    // Set active navigation link based on current page
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-menu a').forEach(link => {
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });

    const form = document.getElementById('profile-form');
    const resultsContainer = document.getElementById('internship-results');
    const resultCountSpan = document.getElementById('result-count');
    const initialMessage = document.getElementById('initial-message');
    const visualizationSection = document.querySelector('.visualization-section');
    const runEngineBtn = document.getElementById('run-engine-btn');

    // Sample Internship Data for Demo (PMIS-aligned)
    const mockInternships = [
        {
            company: 'TechCorp AI',
            role: 'Product Analyst Intern - ML Focus',
            location: 'Bangalore, India',
            stipend: '₹5,000/month',
            requiredSkills: ['programming', 'data-analysis', 'market-research'],
            sector: 'it-software',
            focusArea: 'Technical Skills Development',
            companySize: 'large'
        },
        {
            company: 'GrowthSaaS',
            role: 'Associate PM Intern - B2B',
            location: 'Mumbai, India',
            stipend: '₹5,000/month',
            requiredSkills: ['user-story-writing', 'agile-scrum', 'go-to-market'],
            sector: 'it-software',
            focusArea: 'Business Acumen & Strategy',
            companySize: 'medium'
        },
        {
            company: 'HealthFocus',
            role: 'Digital Health PM Intern',
            location: 'Delhi NCR, India',
            stipend: '₹5,000/month',
            requiredSkills: ['ux-design', 'market-research', 'clinical-research'],
            sector: 'healthcare',
            focusArea: 'Industry-Specific Knowledge',
            companySize: 'large'
        },
        {
            company: 'EzyPay Finance',
            role: 'FinTech PM Intern',
            location: 'Chennai, India',
            stipend: '₹5,000/month',
            requiredSkills: ['data-analysis', 'financial-analysis', 'market-research'],
            sector: 'banking',
            focusArea: 'Innovation & Problem Solving',
            companySize: 'medium'
        },
        {
            company: 'AgriTech Solutions',
            role: 'Agri-Tech Product Intern',
            location: 'Hyderabad, India',
            stipend: '₹5,000/month',
            requiredSkills: ['data-analysis', 'market-research', 'problem-solving'],
            sector: 'agriculture',
            focusArea: 'Technical Skills Development',
            companySize: 'startup'
        },
        {
            company: 'AutoInnovate',
            role: 'Automotive PM Intern',
            location: 'Pune, India',
            stipend: '₹5,000/month',
            requiredSkills: ['product-design', 'project-management', 'market-analysis'],
            sector: 'automotive',
            focusArea: 'Industry-Specific Knowledge',
            companySize: 'large'
        },
        {
            company: 'ConsultPro',
            role: 'Management Consulting Intern',
            location: 'Kolkata, India',
            stipend: '₹5,000/month',
            requiredSkills: ['communication', 'strategic-planning', 'decision-making'],
            sector: 'consulting',
            focusArea: 'Business Acumen & Strategy',
            companySize: 'medium'
        },
        {
            company: 'MediaHub',
            role: 'Digital Media PM Intern',
            location: 'Mumbai, India',
            stipend: '₹5,000/month',
            requiredSkills: ['communication', 'market-research', 'leadership'],
            sector: 'media',
            focusArea: 'Professional Networking',
            companySize: 'medium'
        }
    ];

    // Chart.js instance variable
    let matchChart;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        runEngineBtn.disabled = true;
        runEngineBtn.innerHTML = '<span class="ai-spark">🧠</span> Matching...';
        
        // Simulate AI processing time
        setTimeout(() => {
            const formData = new FormData(form);
            const userProfile = {
                name: formData.get('name'),
                age: formData.get('age'),
                education: formData.get('education'),
                currentStatus: formData.get('current-status'),
                skills: formData.getAll('skills'),
                certification: formData.get('certification'),
                learn: formData.get('learn'),
                sector: formData.get('sector-preference'),
                location: formData.get('location-preference'),
                companySize: formData.get('company-size')
            };

            // Validate PMIS eligibility
            if (parseInt(userProfile.age) < 21 || parseInt(userProfile.age) > 24) {
                alert('PMIS Eligibility: You must be between 21-24 years old to participate in the Prime Minister\'s Internship Scheme.');
                runEngineBtn.disabled = false;
                runEngineBtn.innerHTML = '<span class="ai-spark">🚀</span> Find My PMIS Internship Match';
                return;
            }

            const matchedResults = matchInternships(userProfile);
            displayResults(matchedResults);
            updateVisualization(matchedResults, userProfile.skills);

            runEngineBtn.disabled = false;
            runEngineBtn.innerHTML = '<span class="ai-spark">🚀</span> Find My PMIS Internship Match';

        }, 1500); // 1.5 second delay
    });

    /**
     * Calculates a match score for each internship based on user profile.
     * @param {Object} profile - User's input profile.
     * @returns {Array<Object>} Internships with added matchScore and matchLevel.
     */
    function matchInternships(profile) {
        return mockInternships.map(internship => {
            let score = 0;
            const maxScore = 100;

            // 1. Skill Match (up to 35 points)
            const skillOverlap = internship.requiredSkills.filter(skill => profile.skills.includes(skill)).length;
            const maxSkills = internship.requiredSkills.length;
            score += (skillOverlap / maxSkills) * 35;

            // 2. Sector Match (up to 25 points)
            if (profile.sector === 'all' || profile.sector === internship.sector) {
                score += 25;
            } else {
                // Partial match for related sectors
                const sectorMappings = {
                    'it-software': ['consulting', 'media'],
                    'banking': ['fintech'],
                    'healthcare': ['pharmaceuticals'],
                    'automotive': ['manufacturing'],
                    'agriculture': ['fmcg']
                };
                if (sectorMappings[profile.sector]?.includes(internship.sector)) {
                    score += 12;
                }
            }

            // 3. Learning Goal Match (up to 20 points)
            if (profile.learn === internship.focusArea || profile.learn === 'other') {
                score += 20;
            } else if (profile.learn === 'technical-skills' && internship.requiredSkills.some(skill => 
                ['programming', 'data-analysis', 'product-design'].includes(skill))) {
                score += 15;
            } else if (profile.learn === 'business-acumen' && internship.requiredSkills.some(skill => 
                ['strategic-planning', 'market-analysis', 'financial-management'].includes(skill))) {
                score += 15;
            }

            // 4. Location Match (up to 10 points)
            if (profile.location === 'any' || profile.location === 'remote-india') {
                score += 10;
            } else if (profile.location === internship.location.split(',')[0].toLowerCase()) {
                score += 10;
            } else if (internship.location.includes('India')) {
                score += 5; // Partial match for Indian locations
            }

            // 5. Company Size Match (up to 10 points)
            if (profile.companySize === 'any' || profile.companySize === internship.companySize) {
                score += 10;
            }
            
            // Normalize and cap
            score = Math.min(maxScore, Math.round(score));

            let matchLevel;
            let matchClass;
            if (score >= 75) {
                matchLevel = 'Excellent Match';
                matchClass = 'match-high';
            } else if (score >= 50) {
                matchLevel = 'Good Match';
                matchClass = 'match-medium';
            } else if (score >= 25) {
                matchLevel = 'Fair Match';
                matchClass = 'match-low';
            } else {
                matchLevel = 'Low Match';
                matchClass = 'match-low';
            }

            return {
                ...internship,
                matchScore: score,
                matchLevel: matchLevel,
                matchClass: matchClass
            };
        }).sort((a, b) => b.matchScore - a.matchScore); // Sort by score descending
    }

    /**
     * Renders the internship cards.
     * @param {Array<Object>} results - The matched internship data.
     */
    function displayResults(results) {
        resultsContainer.innerHTML = '';
        initialMessage.style.display = 'none';
        resultCountSpan.textContent = `(${results.length})`;

        if (results.length === 0) {
            resultsContainer.innerHTML = '<p class="no-results">No internships matched your profile. Try adjusting your preferences!</p>';
            return;
        }

        results.forEach((internship, index) => {
            const card = document.createElement('article');
            card.className = 'internship-card';
            card.setAttribute('data-company', internship.company);
            card.style.animationDelay = `${index * 0.1}s`;
            
            card.innerHTML = `
                <div class="card-header">
                    <h3>${internship.role}</h3>
                    <span class="match-score-badge ${internship.matchClass}">
                        ${internship.matchScore}% - ${internship.matchLevel}
                    </span>
                </div>
                <div class="card-details">
                    <p><strong>🏢 Company:</strong> ${internship.company}</p>
                    <p><strong>📍 Location:</strong> ${internship.location}</p>
                    <p><strong>🎯 Sector:</strong> ${internship.sector.replace('-', ' & ').replace(/\b\w/g, l => l.toUpperCase())}</p>
                    <p><strong>🏗️ Company Size:</strong> ${internship.companySize.charAt(0).toUpperCase() + internship.companySize.slice(1)}</p>
                    <p><strong>💰 Stipend:</strong> <span class="stipend">${internship.stipend}</span></p>
                    <p><strong>🎓 Focus Area:</strong> ${internship.focusArea}</p>
                </div>
                <button class="view-details-btn" onclick="alert('Demo: Full details for ${internship.role} at ${internship.company} would appear in a modal!\\n\\nApply through: pminternship.mca.gov.in')">Apply Now</button>
            `;
            resultsContainer.appendChild(card);
        });
    }

    /**
     * Initializes or updates the Chart.js visualization.
     * @param {Array<Object>} results - The matched internship data.
     * @param {Array<string>} userSkills - The user's selected skills.
     */
    function updateVisualization(results, userSkills) {
        visualizationSection.style.display = 'block';
        const ctx = document.getElementById('match-chart').getContext('2d');

        // Create a map of skill importance (count of how many top 2 internships require the skill)
        const topResults = results.slice(0, 2); // Focus on top 2 matches for simplicity
        const skillImportance = {};

        userSkills.forEach(skill => skillImportance[skill] = 0);

        topResults.forEach(internship => {
            internship.requiredSkills.forEach(skill => {
                if (userSkills.includes(skill)) {
                    skillImportance[skill] = (skillImportance[skill] || 0) + 1;
                }
            });
        });

        const labels = Object.keys(skillImportance).map(s => {
            const skillMap = {
                'programming': 'Programming',
                'data-analysis': 'Data Analysis',
                'financial-analysis': 'Financial Analysis',
                'clinical-research': 'Clinical Research',
                'product-design': 'Product Design',
                'market-research': 'Market Research',
                'ux-design': 'UX/UI Design',
                'agile-scrum': 'Agile/Scrum',
                'user-story-writing': 'User Story Writing',
                'go-to-market': 'Go-to-Market Strategy',
                'communication': 'Communication',
                'teamwork': 'Teamwork',
                'problem-solving': 'Problem Solving',
                'adaptability': 'Adaptability',
                'time-management': 'Time Management',
                'leadership': 'Leadership',
                'project-management': 'Project Management',
                'market-analysis': 'Market Analysis',
                'financial-management': 'Financial Management',
                'strategic-planning': 'Strategic Planning',
                'decision-making': 'Decision Making'
            };
            return skillMap[s] || s.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase());
        });
        const data = Object.values(skillImportance);

        const chartData = {
            labels: labels,
            datasets: [{
                label: 'Skill Match Count (Top 2 Internships)',
                data: data,
                backgroundColor: 'rgba(63, 81, 181, 0.7)', // Primary Color with opacity
                borderColor: 'rgba(63, 81, 181, 1)',
                borderWidth: 1
            }]
        };

        if (matchChart) {
            matchChart.data = chartData;
            matchChart.update();
        } else {
            matchChart = new Chart(ctx, {
                type: 'bar',
                data: chartData,
                options: {
                    responsive: true,
                    scales: {
                        y: {
                            beginAtZero: true,
                            max: 2, // Max is 2 since we only check top 2 internships
                            ticks: { stepSize: 1 }
                        }
                    },
                    plugins: {
                        legend: { display: false },
                        title: {
                            display: true,
                            text: 'Skills required by top-matched internships'
                        }
                    }
                }
            });
        }
    }
});