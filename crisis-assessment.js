// Crisis Assessment functionality
let currentQuestionIndex = 0;
let answers = [];

const questions = [
    "Are you currently in immediate physical danger?",
    "Do you feel unsafe in your current location?", 
    "Have you been threatened with harm recently?",
    "Do you have thoughts of harming yourself?",
    "Do you have a safe place to go if needed?",
    "Do you have access to emergency contacts?"
];

function handleAnswer(answer) {
    answers.push(answer);
    
    if (currentQuestionIndex < questions.length - 1) {
        currentQuestionIndex++;
        updateQuestion();
    } else {
        showResults();
    }
}

function updateQuestion() {
    document.getElementById('currentQuestion').textContent = questions[currentQuestionIndex];
    document.getElementById('questionCounter').textContent = `${currentQuestionIndex + 1} of ${questions.length}`;
    
    const progress = ((currentQuestionIndex + 1) / questions.length) * 100;
    document.getElementById('progressFill').style.width = `${progress}%`;
}

function calculateRiskLevel() {
    let riskScore = 0;
    
    // First 4 questions increase risk if answered "yes"
    // Last 2 questions increase risk if answered "no"
    answers.forEach((answer, index) => {
        if (index < 4 && answer) riskScore++;
        if (index >= 4 && !answer) riskScore++;
    });
    
    if (riskScore >= 3) return 'high';
    if (riskScore >= 1) return 'medium';
    return 'low';
}

function showResults() {
    const riskLevel = calculateRiskLevel();
    
    document.getElementById('assessmentContainer').style.display = 'none';
    document.getElementById('resultsContainer').style.display = 'block';
    
    const resultIcon = document.getElementById('resultIcon');
    const resultContent = document.getElementById('resultContent');
    
    if (riskLevel === 'high') {
        resultIcon.textContent = '⚠️';
        resultContent.innerHTML = `
            <div class="risk-high">
                <h3 style="color: var(--destructive); margin-bottom: 1rem;">Immediate Support Recommended</h3>
                <p style="margin-bottom: 1rem;">Based on your responses, we recommend connecting with support immediately.</p>
                <div style="display: flex; flex-direction: column; gap: 0.5rem;">
                    <button class="btn btn-primary" onclick="navigateTo('contact-support.html')">Contact Support Now</button>
                    <button class="btn btn-outline" onclick="window.open('tel:911')">Call Emergency Services</button>
                </div>
            </div>
        `;
    } else if (riskLevel === 'medium') {
        resultIcon.textContent = '⚠️';
        resultContent.innerHTML = `
            <div class="risk-medium">
                <h3 style="color: #d97706; margin-bottom: 1rem;">Support Available</h3>
                <p style="margin-bottom: 1rem;">Consider reaching out for support and guidance.</p>
                <button class="btn btn-primary" onclick="navigateTo('contact-support.html')">Explore Support Options</button>
            </div>
        `;
    } else {
        resultIcon.textContent = '✅';
        resultContent.innerHTML = `
            <div class="risk-low">
                <h3 style="color: #059669; margin-bottom: 1rem;">Resources Available</h3>
                <p style="margin-bottom: 1rem;">You're in a relatively safe situation. Explore our resources for ongoing support.</p>
                <button class="btn btn-primary" onclick="navigateTo('legal-guide.html')">View Resources</button>
            </div>
        `;
    }
}

function resetAssessment() {
    currentQuestionIndex = 0;
    answers = [];
    
    document.getElementById('assessmentContainer').style.display = 'block';
    document.getElementById('resultsContainer').style.display = 'none';
    
    updateQuestion();
}

// Initialize assessment when page loads
document.addEventListener('DOMContentLoaded', function() {
    if (window.location.pathname.includes('crisis-assessment')) {
        updateQuestion();
    }
});