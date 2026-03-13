// Volunteer form functionality
function handleVolunteerSubmit(event) {
    event.preventDefault();
    
    const formData = {
        firstName: document.getElementById('firstName').value,
        lastName: document.getElementById('lastName').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        experience: document.getElementById('experience').value,
        motivation: document.getElementById('motivation').value,
        availability: getCheckedValues('availability'),
        interests: getCheckedValues('interests')
    };
    
    // Simple validation
    if (!formData.firstName || !formData.lastName || !formData.email) {
        alert('Please fill in all required fields');
        return;
    }
    
    // In a real app, this would submit to a backend
    console.log('Volunteer application submitted:', formData);
    alert('Thank you for your interest in volunteering! We\'ll be in touch soon.');
    navigateTo('dashboard.html');
}

function getCheckedValues(name) {
    const checkboxes = document.querySelectorAll(`input[name="${name}"]:checked`);
    return Array.from(checkboxes).map(cb => cb.value);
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
});