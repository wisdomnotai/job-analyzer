document.addEventListener('DOMContentLoaded', () => {
    const skillInput = document.getElementById('skill-input');
    const analyzeBtn = document.getElementById('analyze-btn');
    const skillsList = document.getElementById('skills-list');
    const resultsSection = document.getElementById('results-section');
    const resultsContainer = document.getElementById('results-container');

    let skills = [];

    // Add skill on Enter key
    skillInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            addSkill();
        }
    });

    // Add skill function
    function addSkill() {
        const val = skillInput.value.trim();
        if (val && !skills.includes(val.toLowerCase())) {
            skills.push(val.toLowerCase());
            renderSkills();
            skillInput.value = '';
        }
    }

    // Remove skill function
    window.removeSkill = (skill) => {
        skills = skills.filter(s => s !== skill);
        renderSkills();
    };

    // Render skills tags
    function renderSkills() {
        skillsList.innerHTML = skills.map(skill => `
            <div class="skill-tag">
                ${skill}
                <span onclick="removeSkill('${skill}')">&times;</span>
            </div>
        `).join('');
    }

    // Analyze button click
    analyzeBtn.addEventListener('click', async () => {
        if (skills.length === 0) {
            alert('Please add at least one skill!');
            return;
        }

        analyzeBtn.textContent = 'Analyzing...';
        analyzeBtn.disabled = true;

        try {
            const response = await fetch('/api/analyze', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ skills }),
            });

            const data = await response.json();
            renderResults(data);
            resultsSection.classList.remove('hidden');
            
            // Scroll to results
            resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });

        } catch (error) {
            console.error('Error:', error);
            alert('Something went wrong. Please try again.');
        } finally {
            analyzeBtn.textContent = 'Analyze Profile';
            analyzeBtn.disabled = false;
        }
    });

    // Render results cards
    function renderResults(jobs) {
        if (jobs.length === 0) {
            resultsContainer.innerHTML = '<p style="text-align:center; color:var(--text-secondary);">No matching jobs found. Try adding more skills!</p>';
            return;
        }

        resultsContainer.innerHTML = jobs.map((job, index) => {
            let matchClass = 'match-low';
            if (job.match_percentage >= 80) matchClass = 'match-high';
            else if (job.match_percentage >= 50) matchClass = 'match-medium';

            const matchedSkillsHtml = job.matched_skills.map(s => 
                `<span class="skill-badge skill-match">${s}</span>`
            ).join('');
            
            const missingSkillsHtml = job.missing_skills.map(s => 
                `<span class="skill-badge skill-missing">${s}</span>`
            ).join('');

            return `
                <div class="job-card" style="animation-delay: ${index * 100}ms">
                    <div class="job-header">
                        <div>
                            <div class="job-title">${job.role}</div>
                            <div class="job-level">${job.level}</div>
                        </div>
                        <div class="match-score ${matchClass}">${job.match_percentage}% Match</div>
                    </div>
                    <p class="job-description">${job.description}</p>
                    <div class="skills-breakdown">
                        ${matchedSkillsHtml}
                        ${missingSkillsHtml}
                    </div>
                </div>
            `;
        }).join('');
    }
});
