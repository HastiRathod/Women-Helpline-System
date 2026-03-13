// Feedback form functionality
function handleFeedbackSubmit(event) {
    event.preventDefault();
    
    const formData = {
        serviceUsed: document.getElementById('serviceUsed').value,
        rating: document.querySelector('input[name="rating"]:checked')?.value,
        experience: document.getElementById('experience').value,
        suggestions: document.getElementById('suggestions').value,
        anonymous: document.getElementById('anonymous').checked,
        contactEmail: document.getElementById('contactEmail').value
    };
    
    // Simple validation
    if (!formData.serviceUsed || !formData.rating || !formData.experience) {
        alert('Please fill in all required fields');
        return;
    }
    
    // In a real app, this would submit to a backend
    console.log('Feedback submitted:', formData);
    alert('Thank you for your feedback! Your input helps us improve our services.');
    navigateTo('dashboard.html');
}

// Toggle contact info visibility based on anonymous checkbox
document.addEventListener('DOMContentLoaded', function() {
    const anonymousCheckbox = document.getElementById('anonymous');
    const contactInfo = document.getElementById('contactInfo');
    
    if (anonymousCheckbox && contactInfo) {
        anonymousCheckbox.addEventListener('change', function() {
            contactInfo.style.display = this.checked ? 'none' : 'block';
        });
    }
    
    // Star rating interaction
    const ratingInputs = document.querySelectorAll('input[name="rating"]');
    const ratingLabels = document.querySelectorAll('.rating-stars label');
    
    ratingInputs.forEach((input, index) => {
        input.addEventListener('change', function() {
            ratingLabels.forEach((label, labelIndex) => {
                if (labelIndex >= (5 - parseInt(this.value))) {
                    label.style.color = '#FFD700'; // Gold color for selected stars
                } else {
                    label.style.color = '#ddd'; // Gray for unselected
                }
            });
        });
    });
});