document.getElementById('colorForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const selectedColor = document.querySelector('input[name="color"]:checked').value;
    const popover = document.getElementById('popover');
    popover.style.display = 'block';
    popover.textContent = `Selected color: ${selectedColor}`;
    setTimeout(() => {
        popover.style.display = 'none';
    }, 3000);
});