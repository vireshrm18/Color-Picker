const colorInput = document.getElementById('colorInput');
const colorBox = document.getElementById('colorBox');
const colorList = document.getElementById('colorList');

let savedColors = [];

// Load saved colors from localStorage
function loadColors() {
    const stored = localStorage.getItem('savedColors');
    if (stored) {
        savedColors = JSON.parse(stored);
        renderColors();
    }
}

// Save colors to localStorage
function saveColors() {
    localStorage.setItem('savedColors', JSON.stringify(savedColors));
}

// Render saved colors
function renderColors() {
    colorList.innerHTML = '';
    savedColors.forEach(color => {
        const colorItem = document.createElement('div');
        colorItem.className = 'color-item';
        colorItem.style.backgroundColor = color;
        colorItem.title = color;
        colorItem.addEventListener('click', () => {
            colorInput.value = color;
            colorBox.style.backgroundColor = color;
        });
        colorList.appendChild(colorItem);
    });
}

// Handle color change
colorInput.addEventListener('change', (e) => {
    const selectedColor = e.target.value;
    
    // Update background
    colorBox.style.backgroundColor = selectedColor;
    
    // Save color if not already saved
    if (!savedColors.includes(selectedColor)) {
        savedColors.push(selectedColor);
        saveColors();
        renderColors();
    }
});

// Initialize
loadColors();
colorBox.style.backgroundColor = colorInput.value;
