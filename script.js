document.addEventListener('DOMContentLoaded', function() {
    const featureLinks = document.querySelectorAll('.feature-link');
    const contentSections = document.querySelectorAll('.content-section');
    
    featureLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('data-target');
            
            // Remove active class from all buttons
            featureLinks.forEach(l => l.classList.remove('active-feature'));
            
            // Add active class to clicked button
            this.classList.add('active-feature');
            
            // Hide all content sections
            contentSections.forEach(section => {
                section.classList.remove('active-content');
            });
            
            // Show the target content section
            const targetSection = document.getElementById('content-' + targetId);
            if (targetSection) {
                targetSection.classList.add('active-content');
            }
        });
    });
    
    // Set first item as active by default (BEST EDUCATION)
    const firstLink = document.querySelector('[data-target="best-education"]');
    if (firstLink) {
        firstLink.click();
    }
});

// Handle course card clicks
document.addEventListener('DOMContentLoaded', function() {
    const courseCards = document.querySelectorAll('.course-card');
    
    courseCards.forEach(card => {
        card.addEventListener('click', function() {
            // Remove active class from all cards
            courseCards.forEach(c => c.classList.remove('active-card'));
            
            // Add active class to clicked card
            this.classList.add('active-card');
        });
    });
});

// Handle home page popup boxes (ALL COURSES, VIRTUAL CLASS, REAL MEETING)
document.addEventListener('DOMContentLoaded', function() {
    const normalLinks = document.querySelectorAll('.normal-link[data-popup]');
    const popupBoxes = document.querySelectorAll('.content-popup-box');
    const closeButtons = document.querySelectorAll('.content-popup-box .close-btn');
    
    // Handle link clicks
    normalLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const popupId = this.getAttribute('data-popup');
            const popupBox = document.getElementById(popupId);
            
            if (popupBox) {
                // Toggle the clicked popup
                const isActive = popupBox.classList.contains('active');
                
                // Close all popups first
                popupBoxes.forEach(box => {
                    box.classList.remove('active');
                });
                
                // Open the clicked popup if it wasn't active
                if (!isActive) {
                    popupBox.classList.add('active');
                }
            }
        });
    });
    
    // Handle close button clicks
    closeButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const popupBox = this.closest('.content-popup-box');
            if (popupBox) {
                popupBox.classList.remove('active');
            }
        });
    });
    
    // Close popups when clicking outside
    document.addEventListener('click', function(e) {
        const isLinkClick = e.target.closest('.normal-link[data-popup]');
        const isPopupClick = e.target.closest('.content-popup-box');
        const isCloseClick = e.target.closest('.close-btn');
        
        if (!isLinkClick && !isPopupClick && !isCloseClick) {
            popupBoxes.forEach(box => {
                box.classList.remove('active');
            });
        }
    });
});


// Handle Contact Popup
document.addEventListener('DOMContentLoaded', function() {
    const contactLink = document.getElementById('contact-link');
    const contactPopup = document.getElementById('contact-popup');
    const contactCloseBtn = document.getElementById('contact-close-btn');
    
    if (contactLink && contactPopup) {
        // Open popup when clicking contact link
        contactLink.addEventListener('click', function(e) {
            e.preventDefault();
            contactPopup.classList.add('active');
            document.body.style.overflow = 'hidden'; // Prevent background scrolling
        });
        
        // Close popup when clicking close button
        if (contactCloseBtn) {
            contactCloseBtn.addEventListener('click', function() {
                contactPopup.classList.remove('active');
                document.body.style.overflow = ''; // Restore scrolling
            });
        }
        
        // Close popup when clicking outside
        contactPopup.addEventListener('click', function(e) {
            if (e.target === contactPopup) {
                contactPopup.classList.remove('active');
                document.body.style.overflow = ''; // Restore scrolling
            }
        });
        
        // Close popup with Escape key
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && contactPopup.classList.contains('active')) {
                contactPopup.classList.remove('active');
                document.body.style.overflow = ''; // Restore scrolling
            }
        });
    }
});