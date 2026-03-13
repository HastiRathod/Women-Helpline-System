// Legal guide accordion functionality
function toggleAccordion(trigger) {
    const item = trigger.parentElement;
    const content = item.querySelector('.accordion-content');
    const icon = trigger.querySelector('.accordion-icon');
    
    // Close all other accordion items
    const allItems = document.querySelectorAll('.accordion-item');
    allItems.forEach(otherItem => {
        if (otherItem !== item) {
            const otherContent = otherItem.querySelector('.accordion-content');
            const otherIcon = otherItem.querySelector('.accordion-icon');
            otherContent.style.display = 'none';
            otherIcon.textContent = '+';
            otherItem.classList.remove('active');
        }
    });
    
    // Toggle current item
    if (content.style.display === 'block') {
        content.style.display = 'none';
        icon.textContent = '+';
        item.classList.remove('active');
    } else {
        content.style.display = 'block';
        icon.textContent = '−';
        item.classList.add('active');
    }
}