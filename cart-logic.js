// cart-logic.js

// CONFIGURACIÓN
const PHONE_NUMBER = "525535433821"; // Tu número de WhatsApp

// VARIABLES DE ESTADO
let cart = [];
let currentProduct = {};

// PRECIOS OFICIALES (Basados en tu imagen)
// Nota: Hemos configurado la "Promo 2x" como opción principal para venta por volumen.
const PRICES = {
    normal: [
        { name: "2 Chicas (Promo)", price: 175 },
        { name: "2 Medianas (Promo)", price: 245 },
        { name: "2 Grandes (Promo)", price: 280 },
        { name: "2 Familiares (Promo)", price: 310 },
        { name: "1 Mediana", price: 145 },
        { name: "1 Grande", price: 175 },
        { name: "1 Familiar", price: 200 }
    ],
    rectangular: [
        { name: "1 Rectangular + Refresco", price: 290 },
        { name: "2 Rectangulares + Refresco", price: 460 }
    ]
};

// 1. ABRIR MODAL
function openModal(name, desc, isRectangular) {
    const modal = document.getElementById('product-modal');
    const content = document.getElementById('modal-content');
    const title = document.getElementById('modal-title');
    const description = document.getElementById('modal-desc');
    const optionsContainer = document.getElementById('size-options');
    
    // Resetear
    currentProduct = { name, isRectangular, selectedPrice: 0, selectedSize: '' };
    
    // Llenar datos
    title.innerText = name;
    description.innerText = desc;
    optionsContainer.innerHTML = '';

    // Elegir lista de precios
    const priceList = isRectangular ? PRICES.rectangular : PRICES.normal;

    // Generar opciones HTML
    priceList.forEach((opt, index) => {
        // Seleccionar la primera opción por defecto
        if (index === 0) selectSize(opt.price, opt.name);

        const row = document.createElement('div');
        row.className = 'flex items-center justify-between border-2 border-gray-100 p-3 rounded-lg cursor-pointer hover:bg-blue-50 hover:border-blue-300 transition group';
        row.onclick = () => selectSize(opt.price, opt.name, row);
        
        // ID único para el radio
        const radioId = `opt_${index}`;

        row.innerHTML = `
            <div class="flex items-center gap-3">
                <div class="w-5 h-5 rounded-full border-2 border-gray-300 flex items-center justify-center radio-ui">
                    <div class="w-3 h-3 rounded-full bg-blue-500 hidden radio-dot"></div>
                </div>
                <span class="font-bold text-gray-700 group-hover:text-blue-600">${opt.name}</span>
            </div>
            <span class="font-black text-xl text-dayma-red">$${opt.price}</span>
        `;
        
        // Marcar visualmente el primero
        if(index === 0) row.classList.add('selected-row', 'border-blue-500', 'bg-blue-50');
        
        optionsContainer.appendChild(row);
    });

    // Mostrar modal con animación
    modal.classList.remove('hidden');
    // Pequeño delay para la transición de opacidad
    setTimeout(() => {
        modal.classList.remove('opacity-0');
        content.classList.remove('scale-95');
        content.classList.add('scale-100');
    }, 10);
}

// 2. SELECCIONAR TAMAÑO
function selectSize(price, sizeName, element) {
    currentProduct.selectedPrice = price;
    currentProduct.selectedSize = sizeName;
    document.getElementById('modal-price').innerText = `$${price}`;
    
    // Actualizar estilos visuales si se pasó el elemento (click manual)
    if(element) {
        const rows = document.getElementById('size-options').children;
        for(let row of rows) {
            row.classList.remove('border-blue-500', 'bg-blue-50');
            row.querySelector('.radio-dot').classList.add('hidden');
        }
        element.classList.add('border-blue-500', 'bg-blue-50');
        element.querySelector('.radio-dot').classList.remove('hidden');
    }
}

function closeModal() {
    const modal = document.getElementById('product-modal');
    const content = document.getElementById('modal-content');
    
    modal.classList.add('opacity-0');
    content.classList.remove('scale-100');
    content.classList.add('scale-95');
    
    setTimeout(() => {
        modal.classList.add('hidden');
    }, 300);
}

// 3. AGREGAR AL CARRITO
function addToCart() {
    cart.push({
        product: currentProduct.name,
        size: currentProduct.selectedSize,
        price: currentProduct.selectedPrice
    });
    
    closeModal();
    updateCartUI();
    
    // Feedback visual en el icono del carrito
    const counterBtn = document.querySelector('nav div[onclick="toggleCart()"]');
    counterBtn.classList.add('scale-110', 'bg-yellow-300');
    setTimeout(() => {
        counterBtn.classList.remove('scale-110', 'bg-yellow-300');
    }, 300);
}

// 4. ACTUALIZAR INTERFAZ DEL CARRITO
function updateCartUI() {
    // Contador Nav
    document.getElementById('cart-count').innerText = cart.length;
    
    const container = document.getElementById('cart-items');
    const totalEl = document.getElementById('cart-total');
    
    if (cart.length === 0) {
        container.innerHTML = `
            <div class="flex flex-col items-center justify-center py-10 text-gray-400">
                <i class="fas fa-pizza-slice text-4xl mb-3 opacity-50"></i>
                <p>Tu carrito está vacío.</p>
                <p class="text-sm">¡Agrega unas pizzas!</p>
            </div>`;
        totalEl.innerText = "$0";
        return;
    }

    let total = 0;
    container.innerHTML = '';
    
    cart.forEach((item, index) => {
        total += item.price;
        const itemEl = document.createElement('div');
        itemEl.className = 'flex justify-between items-center bg-white p-3 rounded-lg shadow-sm border-l-4 border-blue-500 animate-slide-up';
        itemEl.style.animationDelay = `${index * 50}ms`;
        
        itemEl.innerHTML = `
            <div>
                <div class="font-bold text-gray-800 text-lg">${item.product}</div>
                <div class="text-sm text-gray-500 font-semibold bg-gray-100 px-2 py-0.5 rounded inline-block">
                    ${item.size}
                </div>
            </div>
            <div class="flex items-center gap-4">
                <span class="font-black text-gray-800">$${item.price}</span>
                <button onclick="removeFromCart(${index})" class="text-red-400 hover:text-red-600 hover:bg-red-50 w-8 h-8 rounded-full transition">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `;
        container.appendChild(itemEl);
    });

    totalEl.innerText = `$${total}`;
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartUI();
}

function toggleCart() {
    const modal = document.getElementById('cart-modal');
    
    if (modal.classList.contains('hidden')) {
        modal.classList.remove('hidden');
        modal.classList.add('flex');
    } else {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
    }
}

// 5. ENVIAR PEDIDO A WHATSAPP
function sendOrder() {
    if(cart.length === 0) return alert("Agrega al menos una pizza para ordenar.");

    const name = document.getElementById('customer-name').value.trim();
    const address = document.getElementById('customer-address').value.trim();

    if(!name || !address) {
        alert("⚠️ Por favor escribe tu NOMBRE y DIRECCIÓN para saber dónde entregar.");
        return;
    }

    let itemsList = "";
    let total = 0;

    cart.forEach(item => {
        itemsList += `🍕 *${item.product}* \n   └ ${item.size} - $${item.price}\n`;
        total += item.price;
    });

    const msg = `*¡HOLA! QUIERO HACER UN PEDIDO* 🛵\n\n` +
                `👤 *Cliente:* ${name}\n` +
                `📍 *Dirección:* ${address}\n` +
                `--------------------------------\n` +
                itemsList +
                `--------------------------------\n` +
                `💰 *TOTAL A PAGAR: $${total}*`;

    // Codificar para URL
    const encodedMsg = encodeURIComponent(msg);
    
    window.open(`https://wa.me/${PHONE_NUMBER}?text=${encodedMsg}`, '_blank');
}