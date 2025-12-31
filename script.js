document.addEventListener("DOMContentLoaded", function() {
    const contactForm = document.getElementById('contactForm');
    if(contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const name = document.getElementById('nameInput').value;
            if(name) {
                alert(`Thank you, ${name}! Your message has been "sent" (demo mode).`);
                contactForm.reset();
            }
        });
    }

    const skillPills = document.querySelectorAll('.skill-pill');
    skillPills.forEach(pill => {
        pill.addEventListener('click', function() {
            console.log(`Interested in: ${this.innerText}`);
        });
    });
});
