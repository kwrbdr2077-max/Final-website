// Toggle between English and Nepali
function toggleParentMode() {
    const engTexts = document.querySelectorAll('.eng-text');
    const nepTexts = document.querySelectorAll('.nep-text');
    const btn = document.getElementById('parentModeBtn');

    // Check current state based on first Nepali element
    if (nepTexts.length > 0 && nepTexts[0].style.display === 'none') {
        // Switch to Nepali
        engTexts.forEach(t => t.style.display = 'none');
        nepTexts.forEach(t => t.style.display = 'block');
        
        btn.innerHTML = '<i class="fas fa-globe"></i> English Mode';
        btn.style.background = '#00b894';
    } else {
        // Switch to English
        engTexts.forEach(t => t.style.display = 'block');
        nepTexts.forEach(t => t.style.display = 'none');
        
        btn.innerHTML = '<i class="fas fa-user-friends"></i> Parents Mode: Nepali';
        btn.style.background = '#6c5ce7';
    }
}

// Live Playground Logic
const htmlInput = document.getElementById('htmlInput');
const output = document.getElementById('output');

if(htmlInput && output) {
    htmlInput.addEventListener('input', () => {
        output.innerHTML = htmlInput.value;
    });
    // Initialize
    output.innerHTML = htmlInput.value;
}

// Simple Mobile Menu Toggle (Optional expansion)
function toggleMenu() {
    alert("Mobile menu would open here! (You can expand this later)");
}