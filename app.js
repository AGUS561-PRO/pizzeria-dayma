// app.js

const STORE_COORDS = { lat: 19.3242, lng: -99.1755 }; 
const MAX_FREE_KM = 1.0; 
const WHATSAPP_NUMBER = "525535433821";

// DATOS DEL MENÚ (Intactos)
const MENU_DATA = {
    clasicas: [
        { id: 'esp', name: 'Dayma Especial', desc: 'Pierna, Pollo, Cebolla, Elote, Chipotle y Aguacate', image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=500&q=60' },
        { id: 'haw', name: 'Hawaiana', desc: 'Jamón y Piña', image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=500&q=60' },
        { id: 'haw_esp', name: 'Hawaiana Especial', desc: 'Jamón, Piña y Tocino', image: 'hawaiana.png' },
        { id: 'mex', name: 'Mexicana', desc: 'Pollo, Pierna, Jalapeño y Aguacate', image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=500&q=60' },
        { id: 'carnes', name: 'Carnes Frías', desc: 'Jamón, Pierna, Salami, Peperoni y Salchicha', image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=500&q=60' },
        { id: 'pastor', name: 'Al Pastor', desc: 'Carne al Pastor, Piña y Cebolla', image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=500&q=60' },
        { id: 'capri', name: 'Caprichosa', desc: 'Salami, Peperoni y Salchicha', image: 'https://comedera.com/wp-content/uploads/sites/9/2022/04/Pizza-capricciosa-shutterstock_1758758507.jpg?w=4096' },
        { id: 'ranch', name: 'Ranchera', desc: 'Chorizo, Tocino, Frijoles, Jalapeños y Aguacate', image: 'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?auto=format&fit=crop&w=500&q=60' },
        { id: 'veg', name: 'Vegetariana', desc: 'P. Verde, Cebolla, Champiñón, Elote y Aguacate', image: 'https://images.unsplash.com/photo-1588315029754-2dd089d39a1a?auto=format&fit=crop&w=500&q=60' },
        { id: 'comb', name: 'Combinada', desc: 'Jamón, Champiñón, Chorizo, P. Verde, Cebolla y Salami', image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=500&q=60' },
        { id: 'bol', name: 'Boloñesa', desc: 'Carne Molida, Cebolla y Tocino', image: 'https://cdn.colombia.com/gastronomia/2011/11/15/pizza-bolonesa-casera-3216.jpg' },
        { id: 'azt', name: 'Azteca', desc: 'Champiñón, Cebolla, Tocino, Frijoles y Jalapeños', image: 'https://images.unsplash.com/photo-1594007654729-407eedc4be65?auto=format&fit=crop&w=500&q=60' },
        { id: 'deli', name: 'Delicarnes', desc: 'Pierna, Chorizo, Jamón y Salchicha', image: 'https://images.unsplash.com/photo-1600028068383-ea11a7a101f3?auto=format&fit=crop&w=500&q=60' },
        { id: 'oax', name: 'Oaxaqueña', desc: 'Pierna, Frijoles, Chipotle, Cebolla y Aguacate', image: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&w=500&q=60' },
        { id: 'clas', name: 'Clásica', desc: 'Champiñones, Peperoni y Jalapeños', image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=500&q=60' },
        { id: 'trop', name: 'Tropical', desc: 'Atún, Champiñón, Piña y Quesos', image: 'https://images.unsplash.com/photo-1552539618-7eec9b4d1796?auto=format&fit=crop&w=500&q=60' },
        { id: 'pep', name: 'Peperoni', desc: 'Peperoni con Queso', image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=500&q=60' }
    ],
    rectangular: [
        { id: 'rec_haw', name: 'Rectangular Hawaiana', desc: 'La gigante con Jamón y Piña. Incluye Refresco 2L.', price: 290, image: 'https://i.ytimg.com/vi/wrqRZNtfgh4/maxresdefault.jpg' },
        { id: 'rec_pep', name: 'Rectangular Peperoni', desc: 'La gigante con Peperoni. Incluye Refresco 2L.', price: 290, image: 'https://i.ytimg.com/vi/CM8HWEhqxIk/hqdefault.jpg' },
        { id: 'rec_mex', name: 'Rectangular Mexicana', desc: '24 rebanadas de Pollo, Pierna, Jalapeño. Incluye Refresco 2L.', price: 290, image: 'pizzacuamex.png' },
        { id: 'rec_comb', name: 'Rectangular Combinada', desc: '24 rebanadas con Jamón, Chorizo, Salami. Incluye Refresco 2L.', price: 290, image: 'image.png' }
    ],
    paquetes: [
        { id: 'pq1', name: 'Paquete 1', desc: '3 Pizzas Medianas + Refresco 2L', price: 340, image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=500&q=60' },
        { id: 'pq2', name: 'Paquete 2', desc: '3 Pizzas Grandes + Refresco 2L', price: 380, image: 'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?auto=format&fit=crop&w=500&q=60' },
        { id: 'pq3', name: 'Paquete 3', desc: '3 Pizzas Familiares + Refresco 2L', price: 425, image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=500&q=60' },
        { id: 'promo_rec', name: 'Promo Rectangular Doble', desc: '2 Pizzas Rectangulares + Refrescos', price: 460, image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=500&q=60' }
    ],
    bebidas: [
        { id: 'jarr_mand', name: 'Jarritos Mandarina', desc: '2 Litros', price: 30, image: 'https://chedrauimx.vtexassets.com/arquivos/ids/60476671-800-auto?v=639018722776330000&width=800&height=auto&aspect=true' },
        { id: 'jarr_tam', name: 'Jarritos Tamarindo', desc: '2 Litros', price: 30, image: 'https://www.cityclub.com.mx/on/demandware.static/-/Sites-soriana-grocery-master-catalog/default/dw7e711317/images/product/7501441604213_A.jpg' },
        { id: 'jarr_pin', name: 'Jarritos Piña', desc: '2 Litros', price: 30, image: 'https://i5.walmartimages.com/asr/494ae1c8-1936-4406-9d94-ef24e27eee67.a793ca60439eec490f477d7686074560.jpeg' },
        { id: 'jarr_tor', name: 'Jarritos Toronja', desc: '2 Litros', price: 30, image: 'https://chedrauimx.vtexassets.com/arquivos/ids/59442494-800-auto?v=639003579925130000&width=800&height=auto&aspect=true' }
    ],
    extras: [
        { id: 'esp_rojo', name: 'Espagueti Rojo', desc: 'Jamón, Piña y Queso', price: 65, image: 'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?auto=format&fit=crop&w=500&q=60' },
        { id: 'esp_bol', name: 'Espagueti Boloñesa', desc: 'Carne Molida', price: 65, image: 'https://images.unsplash.com/photo-1622973536968-3ead9e780960?auto=format&fit=crop&w=500&q=60' },
        { id: 'papas', name: 'Papas a la Francesa', desc: 'Orden grande', price: 50, image: 'https://editorialtelevisa.brightspotcdn.com/c1/63/7ab5833b477ebd11372c6c4e3381/como-hacer-papas-a-la-francesa-receta-facil-rapida.jpg' },
    ]
};

const SIZES = {
    'Chica': { slices: 6, price: 175 },
    'Mediana': { slices: 8, price: 245 },
    'Grande': { slices: 10, price: 280 },
    'Familiar': { slices: 12, price: 310 }
};

let cart = [];
let currentSelection = {};
let map, userMarker, userCoords;
let isManualEntry = false; // Flag para saber si es GPS o Manual

document.addEventListener('DOMContentLoaded', () => {
    const splash = document.getElementById('splash-screen');
    setTimeout(() => { splash.style.opacity = '0'; setTimeout(() => splash.remove(), 1000); }, 2500); 
    showCategory('clasicas');
});

// ... (Funciones de Renderizado, Carrito, Modal - Mismos que antes) ...
function showCategory(category) { /* ... Código previo ... */ 
    document.querySelectorAll('.cat-btn').forEach(btn => btn.classList.remove('active'));
    const btnMap = { 'clasicas': 0, 'rectangular': 1, 'paquetes': 2, 'extras': 3, 'bebidas': 4 };
    const btns = document.querySelectorAll('.cat-btn');
    if(btnMap[category] !== undefined) btns[btnMap[category]].classList.add('active');

    const titles = {'clasicas': 'Especialidades Clásicas', 'rectangular': 'Rectangulares', 'paquetes': 'Paquetes', 'extras': 'Extras', 'bebidas': 'Bebidas'};
    document.getElementById('section-title').innerText = titles[category];

    const container = document.getElementById('dynamic-grid');
    container.innerHTML = '';
    
    MENU_DATA[category].forEach(item => {
        const card = document.createElement('div');
        const isRect = category === 'rectangular';
        card.className = isRect ? 'product-card card-rectangular' : 'product-card';
        const imgH = isRect ? 'h-64 md:h-80' : 'h-48'; 

        const btn = category === 'clasicas' 
            ? `<button onclick="openPizzaModal('${item.id}')" class="w-full mt-3 bg-white text-[#006491] border-2 border-[#006491] font-bold py-2 rounded uppercase text-sm">Elegir Tamaño</button>`
            : `<button onclick="addToCartSimple('${item.name}', ${item.price})" class="w-full mt-3 bg-[#E31837] text-white font-bold py-2 rounded hover:bg-red-700 transition uppercase text-sm">Agregar $${item.price}</button>`;

        card.innerHTML = `
            <div class="${imgH} w-full relative overflow-hidden group">
                <img src="${item.image}" class="w-full h-full object-cover transition duration-500 group-hover:scale-110">
                ${isRect ? '<span class="absolute top-4 right-4 bg-yellow-400 text-black font-black px-4 py-2 rounded shadow-lg uppercase tracking-wide">¡Gigante!</span>' : ''}
            </div>
            <div class="p-4 flex flex-col justify-between flex-grow">
                <div><h3 class="font-bold text-lg text-gray-800 leading-tight mb-1">${item.name}</h3><p class="text-xs text-gray-500 line-clamp-2">${item.desc}</p></div>
                ${btn}
            </div>`;
        container.appendChild(card);
    });
}

function openPizzaModal(id) { /* ... Código previo ... */ 
    const product = MENU_DATA.clasicas.find(p => p.id === id);
    currentSelection = { ...product, size: 'Mediana', price: 245, slices: 8 };
    document.getElementById('pizza-modal').classList.remove('hidden');
    document.getElementById('pizza-modal').classList.add('flex');
    document.getElementById('modal-title-preview').innerText = product.name;
    document.getElementById('modal-desc').innerText = product.desc;
    
    const sizesContainer = document.getElementById('modal-sizes');
    sizesContainer.innerHTML = '';
    Object.keys(SIZES).forEach(sizeKey => {
        const data = SIZES[sizeKey];
        const btn = document.createElement('div');
        btn.className = `cursor-pointer p-3 rounded border flex justify-between items-center transition ${sizeKey === 'Mediana' ? 'border-blue-600 bg-blue-50' : 'hover:bg-gray-50'}`;
        btn.onclick = () => selectSize(sizeKey, btn);
        btn.innerHTML = `<span>${sizeKey}</span><span class="font-bold">$${data.price}</span>`;
        sizesContainer.appendChild(btn);
    });
    updatePizzaVisual(8);
}

function selectSize(sizeKey, btnElement) {
    const data = SIZES[sizeKey];
    currentSelection.size = sizeKey;
    currentSelection.price = data.price;
    
    const parent = document.getElementById('modal-sizes');
    Array.from(parent.children).forEach(c => c.className = 'cursor-pointer p-3 rounded border flex justify-between items-center transition hover:bg-gray-50');
    btnElement.className = 'cursor-pointer p-3 rounded border flex justify-between items-center transition border-blue-600 bg-blue-50';
    
    updatePizzaVisual(data.slices);
}

function updatePizzaVisual(slices) {
    const container = document.getElementById('slice-visual-container');
    container.innerHTML = '';
    const lines = slices / 2;
    const degStep = 180 / lines;
    for(let i=0; i<lines; i++) {
        const line = document.createElement('div');
        line.style.cssText = `position:absolute;top:0;bottom:0;left:50%;width:2px;background:rgba(139,69,19,0.3);transform:translateX(-50%) rotate(${i * degStep}deg);`;
        container.appendChild(line);
    }
}

function addToCartSimple(name, price) { cart.push({ name, detail: 'Único', price }); updateCartIcon(); }
function addCurrentPizzaToCart() { cart.push({ name: currentSelection.name, detail: currentSelection.size, price: currentSelection.price }); closeModal(); updateCartIcon(); }
function updateCartIcon() { 
    const c = cart.length; document.getElementById('cart-count').innerText = c; 
    document.getElementById('cart-count-mobile').innerText = c; 
}
function closeModal() { document.getElementById('pizza-modal').classList.add('hidden'); document.getElementById('pizza-modal').classList.remove('flex'); }
function toggleCart() { document.getElementById('cart-modal').classList.toggle('hidden'); renderCartItems(); }

function renderCartItems() {
    const c = document.getElementById('cart-items-container');
    if(cart.length===0) { c.innerHTML='<div class="text-center text-gray-400 mt-10">Vacío ☹️</div>'; document.getElementById('cart-total-display').innerText="$0"; return;}
    let t=0, h='';
    cart.forEach((i,x)=>{ t+=i.price; h+=`<div class="bg-white p-3 rounded shadow border-l-4 border-blue-500 flex justify-between"><div><b>${i.name}</b><br><small>${i.detail}</small></div><div class="flex gap-3"><b>$${i.price}</b><button onclick="cart.splice(${x},1);renderCartItems();updateCartIcon()" class="text-red-500"><i class="fas fa-trash"></i></button></div></div>`});
    c.innerHTML=h; document.getElementById('cart-total-display').innerText=`$${t}`;
}

// 4. MAPA Y VALIDACIÓN (ACTUALIZADO)
function initiateCheckout() { 
    if(cart.length===0) return; 
    document.getElementById('cart-modal').classList.add('hidden'); 
    document.getElementById('location-modal').classList.remove('hidden'); 
    document.getElementById('location-modal').classList.add('flex'); 
    
    // Resetear vistas
    document.getElementById('step-1').classList.remove('hidden');
    document.getElementById('step-2').classList.add('hidden');
    document.getElementById('step-3').classList.add('hidden');
    document.getElementById('step-4').classList.add('hidden');
    document.getElementById('gps-success-msg').classList.add('hidden');
    
    setTimeout(initMap, 100); 
}

function closeLocationModal() { document.getElementById('location-modal').classList.add('hidden'); document.getElementById('location-modal').classList.remove('flex'); }

function initMap() {
    if(!map) {
        map = L.map('map').setView([STORE_COORDS.lat, STORE_COORDS.lng], 15);
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(map);
        L.marker([STORE_COORDS.lat, STORE_COORDS.lng]).addTo(map).bindPopup('<b>Dayma</b>').openPopup();
        L.circle([STORE_COORDS.lat, STORE_COORDS.lng], {color:'red',fillColor:'#f03',fillOpacity:0.1,radius:MAX_FREE_KM*1000}).addTo(map);
    }
}

function getUserLocation() {
    isManualEntry = false;
    document.getElementById('step-1').classList.add('hidden'); 
    document.getElementById('step-2').classList.remove('hidden');
    
    if(navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(showPosition, () => {
            alert("No se pudo obtener ubicación. Intenta manual.");
            enableManualEntry();
        });
    } else {
        alert("GPS no soportado.");
        enableManualEntry();
    }
}

function enableManualEntry() {
    isManualEntry = true;
    document.getElementById('step-1').classList.add('hidden');
    document.getElementById('step-2').classList.add('hidden');
    document.getElementById('step-3').classList.add('hidden');
    // Ir directo al formulario final
    document.getElementById('step-4').classList.remove('hidden');
}

function showPosition(p) {
    userCoords = { lat: p.coords.latitude, lng: p.coords.longitude };
    if(userMarker) map.removeLayer(userMarker);
    userMarker = L.marker([userCoords.lat, userCoords.lng]).addTo(map).bindPopup("Tú").openPopup();
    map.setView([userCoords.lat, userCoords.lng], 16);
    
    const dist = getDistanceFromLatLonInKm(STORE_COORDS.lat, STORE_COORDS.lng, userCoords.lat, userCoords.lng);
    document.getElementById('step-2').classList.add('hidden');
    
    if(dist <= MAX_FREE_KM) {
        // En zona: Mostrar Formulario con Confirmación GPS
        document.getElementById('step-4').classList.remove('hidden');
        document.getElementById('gps-success-msg').classList.remove('hidden');
        document.getElementById('dist-val').innerText = dist.toFixed(2);
    } else {
        // Fuera de zona: Mostrar Alerta
        document.getElementById('step-3').classList.remove('hidden');
    }
}

function finalizeWhatsApp() {
    const n = document.getElementById('final-name').value;
    const ph = document.getElementById('final-phone').value;
    const st = document.getElementById('final-street').value;
    const num = document.getElementById('final-number').value;
    const refs = document.getElementById('final-refs').value;

    if(!n || !ph || !st || !num) return alert("Por favor llena todos los campos (Nombre, Tel, Calle, Número).");
    
    let list = ""; let t=0;
    cart.forEach(i=>{ list+=`▪️ ${i.name} (${i.detail}) - $${i.price}%0A`; t+=i.price; });
    
    // Si hay GPS, añadimos link
    let locationStr = "";
    if (!isManualEntry && userCoords) {
        locationStr = `🗺️ *GPS:* http://maps.google.com/?q=${userCoords.lat},${userCoords.lng}%0A`;
    }

    const msg = `*¡HOLA DAYMA! PEDIDO WEB* 🛵%0A%0A` +
                `👤 *Cliente:* ${n}%0A` +
                `📞 *Tel:* ${ph}%0A` +
                `🏠 *Dirección:* ${st} #${num}%0A` +
                `📍 *Refs:* ${refs}%0A` +
                locationStr +
                `--------------------------------%0A` +
                list +
                `--------------------------------%0A` +
                `💰 *TOTAL A PAGAR: $${t}*`;

    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, '_blank');
}

function getDistanceFromLatLonInKm(lat1,lon1,lat2,lon2) {
  var R = 6371; var dLat = (lat2-lat1)*(Math.PI/180); var dLon = (lon2-lon1)*(Math.PI/180); 
  var a = Math.sin(dLat/2) * Math.sin(dLat/2) + Math.cos(lat1*(Math.PI/180)) * Math.cos(lat2*(Math.PI/180)) * Math.sin(dLon/2) * Math.sin(dLon/2); 
  var c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a)); return R * c; 
}