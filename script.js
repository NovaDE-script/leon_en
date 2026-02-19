
document.addEventListener('DOMContentLoaded', function() {
    console.log('Redline Designs Careers Website loaded.');
    
    // Re-trigger scroll animations on scroll
    const boxes = document.querySelectorAll('.box');
    
    const handleScroll = () => {
        boxes.forEach((box, index) => {
            const boxTop = box.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            // Trigger animation when box enters viewport
            if (boxTop < windowHeight * 0.85) {
                if (!box.classList.contains('animate')) {
                    box.classList.add('animate');
                }
            } else {
                // Remove animation class when scrolling up and box leaves viewport
                if (box.classList.contains('animate')) {
                    box.classList.remove('animate');
                    // Force reflow to restart animation
                    void box.offsetWidth;
                }
            }
        });
    };

    // Initial setup
    boxes.forEach((box) => {
        box.style.opacity = '0';
    });

    window.addEventListener('scroll', handleScroll, false);
    handleScroll(); // Call on load
    
    // Contact link interaction
    const contactLink = document.querySelector('a[href^="mailto:"]');
    if (contactLink) {
        contactLink.addEventListener('click', function() {
            alert('Thank you for your interest! Your application will be processed.');
        });
    }

    // Smooth parallax effect on scroll - reduced intensity
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        document.body.style.backgroundPosition = '0px ' + (scrolled * 0.15) + 'px';
    }, false);
});