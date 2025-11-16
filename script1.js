const urlParams = new URLSearchParams(window.location.search);
const mode = urlParams.get('mode'); // will be 'register' or null
const captchaCodeElement = document.getElementById('captcha-code');
const captchaInputElement = document.getElementById('captcha-input');
const refreshCaptchaButton = document.getElementById('refresh-captcha');
const submitCaptchaButton = document.getElementById('submit-captcha');
const errorMessage = document.getElementById('error-message');
const captchaContainer = document.getElementById('captcha-container');
const contentContainer = document.getElementById('content-container');

let correctCaptchaCode = generateCaptchaCode();

// Display the initial captcha code
captchaCodeElement.textContent = correctCaptchaCode;

// Refresh the captcha code
refreshCaptchaButton.addEventListener('click', () => {
    correctCaptchaCode = generateCaptchaCode();
    captchaCodeElement.textContent = correctCaptchaCode;
    captchaInputElement.value = '';
    errorMessage.textContent = '';
});

// Submit and verify captcha
submitCaptchaButton.addEventListener('click', () => {
    if (captchaInputElement.value === correctCaptchaCode) {
        captchaContainer.style.display = 'none';  // Hide captcha container
        loadContent(); // Load content from c1.html
    } else {
        errorMessage.textContent = 'Invalid captcha code. Please try again.';
        captchaInputElement.value = '';
    }
});

// Helper function to generate captcha code
function generateCaptchaCode() {
    let chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let captchaCode = '';
    for (let i = 0; i < 6; i++) {
        captchaCode += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return captchaCode;
}

// Load content from c1.html dynamically
function loadContent() {
    
    fetch('c1.html')
        .then(response => response.text())
        .then(data => {
            contentContainer.innerHTML = data; // Inject c1.html content into the current page
            window.graphicalPasswordMode = mode; // 'register' or null
            loadScriptsAndStyles(); // Load the necessary scripts and styles
        })
        .catch(error => {
            console.error('Error loading c1.html:', error);
        });
}

// Dynamically load script3.js and style3.css
function loadScriptsAndStyles() {
    // Load CSS
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'style3.css';
    document.head.appendChild(link);

    // Load JS
    const script = document.createElement('script');
    script.src = 'script3.js';
    script.type = 'module';  // ✅ Add this if using ES6 imports
    document.body.appendChild(script);
}

