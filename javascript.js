/**
 * Etch-a-Sketch Pro - Lógica del Juego
 * 
 * Este script maneja la creación dinámica de la cuadrícula, los diferentes modos de dibujo
 * y la interacción con la interfaz de usuario.
 */

// Elementos del DOM
const container = document.getElementById('container');
const colorPicker = document.getElementById('colorPicker');
const colorBtn = document.getElementById('colorBtn');
const rainbowBtn = document.getElementById('rainbowBtn');
const eraserBtn = document.getElementById('eraserBtn');
const clearBtn = document.getElementById('clearBtn');
const sizeRange = document.getElementById('sizeRange');
const sizeValue = document.getElementById('sizeValue');
const resizeBtn = document.getElementById('resizeBtn');

// Estado de la aplicación
let currentColor = '#333333';
let currentMode = 'color'; // Modos: 'color', 'rainbow', 'eraser'
let currentSize = 16;

/**
 * Cambia el modo de dibujo actual y actualiza la UI
 * @param {string} newMode - El modo de dibujo seleccionado
 */
function setMode(newMode) {
    currentMode = newMode;
    
    // Actualizar estados visuales de los botones
    [colorBtn, rainbowBtn, eraserBtn].forEach(btn => btn.classList.remove('active'));
    
    if (newMode === 'color') colorBtn.classList.add('active');
    else if (newMode === 'rainbow') rainbowBtn.classList.add('active');
    else if (newMode === 'eraser') eraserBtn.classList.add('active');
}

/**
 * Genera un color aleatorio en formato RGB
 * @returns {string} Color aleatorio
 */
function getRandomColor() {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    return `rgb(${r}, ${g}, ${b})`;
}

/**
 * Función que maneja el cambio de color de los cuadrados
 * @param {Event} e - Evento del mouse
 */
function changeColor(e) {
    // Solo permitimos dibujar si el cursor entra en el cuadrado
    if (e.type === 'mouseover' && !e.buttons) return;

    if (currentMode === 'rainbow') {
        e.target.style.backgroundColor = getRandomColor();
    } else if (currentMode === 'color') {
        e.target.style.backgroundColor = currentColor;
    } else if (currentMode === 'eraser') {
        e.target.style.backgroundColor = '#ffffff';
    }
}

/**
 * Crea la cuadrícula de dibujo
 * @param {number} size - Número de cuadrados por lado (size x size)
 */
function createGrid(size) {
    container.innerHTML = '';
    
    // Configuramos el contenedor para usar CSS Grid dinámicamente
    container.style.gridTemplateColumns = `repeat(${size}, 1fr)`;
    container.style.gridTemplateRows = `repeat(${size}, 1fr)`;

    const totalSquares = size * size;

    for (let i = 0; i < totalSquares; i++) {
        const square = document.createElement('div');
        square.classList.add('grid-square');
        
        // Eventos para dibujar
        // Soporta click y arrastre
        square.addEventListener('mouseover', changeColor);
        square.addEventListener('mousedown', changeColor);
        
        container.appendChild(square);
    }
}

/**
 * Limpia el lienzo sin cambiar el tamaño
 */
function clearGrid() {
    const squares = container.querySelectorAll('.grid-square');
    squares.forEach(square => square.style.backgroundColor = '#ffffff');
}

/**
 * Actualiza el texto del regulador de tamaño
 */
function updateSizeValue(e) {
    sizeValue.textContent = `${e.target.value} x ${e.target.value}`;
}

// --- Event Listeners ---

// Botones de modo
colorBtn.addEventListener('click', () => setMode('color'));
rainbowBtn.addEventListener('click', () => setMode('rainbow'));
eraserBtn.addEventListener('click', () => setMode('eraser'));
clearBtn.addEventListener('click', clearGrid);

// Inputs de control
colorPicker.addEventListener('input', (e) => {
    currentColor = e.target.value;
    setMode('color');
});

sizeRange.addEventListener('input', updateSizeValue);
resizeBtn.addEventListener('click', () => {
    currentSize = sizeRange.value;
    createGrid(currentSize);
});

// Inicialización
window.onload = () => {
    createGrid(16);
};