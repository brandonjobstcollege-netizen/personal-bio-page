document.addEventListener('DOMContentLoaded', () => {
    const button = document.getElementById('funFactButton');
    const revealText = document.getElementById('projectReveal');

    // Toggle the hidden fun fact when the button is clicked.
    button.addEventListener('click', () => {
        const isHidden = revealText.classList.contains('hidden');
        revealText.classList.toggle('hidden', !isHidden);
        button.textContent = isHidden ? 'Hide fun fact' : 'Show a fun fact about me';
    });
});
