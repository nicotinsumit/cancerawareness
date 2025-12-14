document.addEventListener('DOMContentLoaded', () => {
    // Quote Functionality
    const quoteText = document.getElementById('quote-text');
    const quoteAuthor = document.getElementById('quote-author');
    const newQuoteBtn = document.getElementById('new-quote');
    const loading = document.getElementById('loading');

    async function fetchQuote() {
        try {
            loading.style.display = 'block';
            newQuoteBtn.disabled = true;
            
            // Using a reliable free API
            const response = await fetch('https://dummyjson.com/quotes/random');
            const data = await response.json();
            
            quoteText.textContent = `"${data.quote}"`;
            quoteAuthor.textContent = `- ${data.author}`;
        } catch (error) {
            console.error('Error fetching quote:', error);
            quoteText.textContent = '"The human spirit is displayed in how we handle the hardest of times."';
            quoteAuthor.textContent = "- Unknown";
        } finally {
            loading.style.display = 'none';
            newQuoteBtn.disabled = false;
        }
    }

    newQuoteBtn.addEventListener('click', fetchQuote);

    // Initial fetch
    // fetchQuote(); // Optional: load one on start if desired, or keep the default static one first

    // Contact Form Handling
    const contactForm = document.getElementById('contact-form');
    const formMessage = document.getElementById('form-message');

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Simulate form submission
        const name = document.getElementById('name').value;
        const submitBtn = document.querySelector('.submit-btn');
        const originalBtnText = submitBtn.textContent;

        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;

        setTimeout(() => {
            contactForm.reset();
            formMessage.textContent = `Thank you, ${name}! Your message has been received. We will be in touch soon.`;
            formMessage.classList.remove('hidden');
            formMessage.classList.add('success-message');
            
            submitBtn.textContent = originalBtnText;
            submitBtn.disabled = false;

            // Hide message after a few seconds
            setTimeout(() => {
                formMessage.classList.add('hidden');
                formMessage.classList.remove('success-message');
            }, 5000);
        }, 1500);
    });

    // Smooth Scrolling for Nav Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
});
