// Smooth Scroll for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const navHeight = document.querySelector('.navbar').offsetHeight;
            const targetPosition = target.offsetTop - navHeight;

            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Fade-in Animation on Scroll
const observerOptions = {
    threshold: 0.2,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe authors grid
const authorsGrid = document.querySelector('.authors-grid');
if (authorsGrid) {
    observer.observe(authorsGrid);
}

// Form Validation and Submission
const subscribeForm = document.getElementById('subscribeForm');
const emailInput = document.getElementById('email');
const privacyCheckbox = document.getElementById('privacy');
const formMessage = document.getElementById('formMessage');

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function showMessage(message, type) {
    formMessage.textContent = message;
    formMessage.className = `form-message ${type}`;

    // Auto-hide success message after 5 seconds
    if (type === 'success') {
        setTimeout(() => {
            formMessage.className = 'form-message';
        }, 5000);
    }
}

subscribeForm.addEventListener('submit', async function(e) {
    e.preventDefault();

    // Clear previous messages
    formMessage.className = 'form-message';
    emailInput.classList.remove('error');

    // Validate email
    const email = emailInput.value.trim();
    if (!validateEmail(email)) {
        emailInput.classList.add('error');
        showMessage('올바른 이메일 주소를 입력해주세요.', 'error');
        return;
    }

    // Validate privacy checkbox
    if (!privacyCheckbox.checked) {
        showMessage('개인정보 수집 및 이용에 동의해주세요.', 'error');
        return;
    }

    // Here you would normally send the data to your mailing service
    // For now, we'll simulate a successful subscription

    try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));

        // TODO: Replace with actual mailing service integration
        // Example for different services:
        // - Stibee: POST to Stibee API endpoint
        // - Substack: Use Substack's embed form action
        // - Mailchimp: POST to Mailchimp API endpoint

        console.log('Subscription request:', { email });

        // Show success message
        showMessage('구독이 완료되었습니다! 매주 목요일 오전에 뉴스레터를 보내드리겠습니다.', 'success');

        // Reset form
        subscribeForm.reset();

    } catch (error) {
        console.error('Subscription error:', error);
        showMessage('구독 처리 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.', 'error');
    }
});

// Real-time email validation
emailInput.addEventListener('blur', function() {
    const email = emailInput.value.trim();
    if (email && !validateEmail(email)) {
        emailInput.classList.add('error');
    } else {
        emailInput.classList.remove('error');
    }
});

emailInput.addEventListener('input', function() {
    if (emailInput.classList.contains('error')) {
        const email = emailInput.value.trim();
        if (validateEmail(email)) {
            emailInput.classList.remove('error');
        }
    }
});

// Navbar background on scroll
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 100) {
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.boxShadow = '0 1px 3px rgba(0, 0, 0, 0.1)';
    }

    lastScroll = currentScroll;
});

// Console message for developers
console.log('%c👋 Maker\'s Note', 'font-size: 20px; font-weight: bold; color: #2563eb;');
console.log('%c메일링 서비스 연동이 필요합니다.', 'font-size: 14px; color: #64748b;');
console.log('%cscript.js의 TODO 주석을 확인하세요.', 'font-size: 14px; color: #64748b;');
