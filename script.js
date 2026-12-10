// Catálogo inicial de autos validados por Cartop
const carsData = [
  {
    id: 1,
    name: 'Toyota RAV4 Hybrid 2024',
    category: 'SUV',
    city: 'Lima · Miraflores',
    pricePerDay: 72,
    rating: 4.98,
    trips: 46,
    transmission: 'Automática',
    seats: 5,
    host: 'Andrés V.',
    image: 'https://images.unsplash.com/photo-1568844293986-8d0400bd4745?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 2,
    name: 'Mazda 3 Sedán Sport 2023',
    category: 'Sedán',
    city: 'Lima · San Isidro',
    pricePerDay: 48,
    rating: 4.92,
    trips: 31,
    transmission: 'Automática',
    seats: 5,
    host: 'Valeria M.',
    image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 3,
    name: 'Tesla Model 3 Long Range',
    category: 'Eléctrico',
    city: 'Lima · Barranco',
    pricePerDay: 110,
    rating: 5.0,
    trips: 24,
    transmission: 'Automática',
    seats: 5,
    host: 'Sebastián R.',
    image: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 4,
    name: 'BMW Serie 4 Coupé',
    category: 'Deportivo',
    city: 'Lima · Surco',
    pricePerDay: 135,
    rating: 4.95,
    trips: 19,
    transmission: 'Automática',
    seats: 4,
    host: 'Diego P.',
    image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 5,
    name: 'Hyundai Tucson Limited 2023',
    category: 'SUV',
    city: 'Lima · La Molina',
    pricePerDay: 64,
    rating: 4.89,
    trips: 52,
    transmission: 'Automática',
    seats: 5,
    host: 'Camila T.',
    image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 6,
    name: 'Kia K3 GT-Line 2024',
    category: 'Sedán',
    city: 'Lima · San Borja',
    pricePerDay: 42,
    rating: 4.91,
    trips: 15,
    transmission: 'Automática',
    seats: 5,
    host: 'Jorge L.',
    image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=800&q=80'
  }
];

let selectedCar = null;
let currentCategory = 'all';
let currentCityQuery = '';

// Elementos del DOM
const carsGrid = document.getElementById('carsGrid');
const categoryFilters = document.getElementById('categoryFilters');
const heroSearchForm = document.getElementById('heroSearchForm');
const toast = document.getElementById('toast');

// Inicializar fechas por defecto (mañana y +3 días)
function initDefaultDates() {
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);
  const returnDay = new Date(today);
  returnDay.setDate(today.getDate() + 4);

  const fmt = (d) => d.toISOString().split('T')[0];

  const pickupInput = document.getElementById('pickupDate');
  const returnInput = document.getElementById('returnDate');
  pickupInput.min = fmt(today);
  pickupInput.value = fmt(tomorrow);
  returnInput.min = fmt(tomorrow);
  returnInput.value = fmt(returnDay);
}

// Mostrar notificación Toast
function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3800);
}

// Renderizar tarjetas del catálogo
function renderCars() {
  const filtered = carsData.filter((car) => {
    const matchesCategory = currentCategory === 'all' || car.category === currentCategory;
    const matchesCity =
      !currentCityQuery ||
      car.city.toLowerCase().includes(currentCityQuery) ||
      car.name.toLowerCase().includes(currentCityQuery);
    return matchesCategory && matchesCity;
  });

  if (filtered.length === 0) {
    carsGrid.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 48px; background: #fff; border-radius: 16px; border: 1px solid #e2e8f0;">
        <h3>No encontramos autos con ese filtro</h3>
        <p style="color: #475569; margin-top: 6px;">Prueba con otra ubicación o selecciona "Todos" en las categorías.</p>
      </div>
    `;
    return;
  }

  carsGrid.innerHTML = filtered
    .map(
      (car) => `
      <article class="car-card">
        <div class="car-image-wrap">
          <img src="${car.image}" alt="${car.name}" loading="lazy" />
          <span class="badge-verified">✓ Validado por Cartop</span>
          <span class="badge-category">${car.category}</span>
        </div>
        <div class="car-body">
          <div class="car-title-row">
            <h3>${car.name}</h3>
            <span class="car-rating">★ ${car.rating.toFixed(2)} (${car.trips})</span>
          </div>
          <p class="car-meta">${car.city} · ${car.transmission} · ${car.seats} asientos</p>
          <div class="host-chip">
            <span class="host-avatar">${car.host.charAt(0)}</span>
            <span>Host: <strong>${car.host}</strong> · Identidad verificada</span>
          </div>
          <div class="car-footer">
            <div class="car-price">
              <strong>$${car.pricePerDay}</strong> <span>USD / día</span>
            </div>
            <button class="btn btn-primary" onclick="openBookingModal(${car.id})">
              Alquilar
            </button>
          </div>
        </div>
      </article>
    `
    )
    .join('');
}

// Filtros de categoría
categoryFilters.addEventListener('click', (e) => {
  if (!e.target.classList.contains('filter-pill')) return;
  document.querySelectorAll('.filter-pill').forEach((btn) => btn.classList.remove('active'));
  e.target.classList.add('active');
  currentCategory = e.target.dataset.category;
  renderCars();
});

// Buscador del Hero
heroSearchForm.addEventListener('submit', (e) => {
  e.preventDefault();
  currentCityQuery = document.getElementById('searchCity').value.trim().toLowerCase();
  renderCars();
  document.getElementById('catalogo').scrollIntoView({ behavior: 'smooth' });
  showToast('Catálogo actualizado con autos validados disponibles.');
});

// Cambio de pestañas Cómo Funciona (Guest vs Host)
document.querySelectorAll('.role-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.role-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');

    const role = btn.dataset.role;
    document.querySelectorAll('.steps-grid').forEach((grid) => grid.classList.remove('active'));
    document.getElementById(`steps-${role}`).classList.add('active');
  });
});

// Calculadora de ingresos para Hosts
const carTierSelect = document.getElementById('carTierSelect');
const daysRange = document.getElementById('daysRange');
const daysOutput = document.getElementById('daysOutput');
const monthlyEarnings = document.getElementById('monthlyEarnings');
const yearlyEarnings = document.getElementById('yearlyEarnings');

function updateEarningsCalculator() {
  const dailyRate = Number(carTierSelect.value);
  const days = Number(daysRange.value);
  const monthly = dailyRate * days;
  const yearly = monthly * 12;

  daysOutput.textContent = `${days} ${days === 1 ? 'día' : 'días'}`;
  monthlyEarnings.textContent = `$${monthly.toLocaleString('en-US')} USD`;
  yearlyEarnings.textContent = `$${yearly.toLocaleString('en-US')} USD`;
}

carTierSelect.addEventListener('change', updateEarningsCalculator);
daysRange.addEventListener('input', updateEarningsCalculator);

// Modal de Reserva (Guest)
const bookingModal = document.getElementById('bookingModal');
const modalPickup = document.getElementById('modalPickup');
const modalReturn = document.getElementById('modalReturn');

window.openBookingModal = function (carId) {
  selectedCar = carsData.find((c) => c.id === carId);
  if (!selectedCar) return;

  document.getElementById('modalCarTitle').textContent = selectedCar.name;
  document.getElementById('modalCarHost').textContent = `Propietario (Host): ${selectedCar.host} · ${selectedCar.city}`;

  modalPickup.value = document.getElementById('pickupDate').value;
  modalReturn.value = document.getElementById('returnDate').value;

  updateBookingSummary();
  bookingModal.classList.add('active');
};

function updateBookingSummary() {
  if (!selectedCar) return;
  const start = new Date(modalPickup.value);
  const end = new Date(modalReturn.value);
  let days = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
  if (isNaN(days) || days < 1) days = 1;

  const subtotal = selectedCar.pricePerDay * days;
  const fee = subtotal * 0.12;
  const total = subtotal + fee;

  document.getElementById('summaryRate').textContent = `$${selectedCar.pricePerDay} x ${days} ${days === 1 ? 'día' : 'días'}`;
  document.getElementById('summarySubtotal').textContent = `$${subtotal.toFixed(2)}`;
  document.getElementById('summaryFee').textContent = `$${fee.toFixed(2)}`;
  document.getElementById('summaryTotal').textContent = `$${total.toFixed(2)} USD`;
}

modalPickup.addEventListener('change', updateBookingSummary);
modalReturn.addEventListener('change', updateBookingSummary);

document.getElementById('bookingForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const guestName = document.getElementById('guestName').value.trim();
  bookingModal.classList.remove('active');
  e.target.reset();
  showToast(`¡Reserva confirmada, ${guestName}! Pago protegido procesado para ${selectedCar.name}.`);
});

// Modal de Registro de Auto (Host)
const hostModal = document.getElementById('hostModal');
const openHostButtons = [
  document.getElementById('btnOpenHostNav'),
  document.getElementById('btnStartHost'),
  document.getElementById('footerHostLink')
];

openHostButtons.forEach((btn) => {
  if (btn) {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      hostModal.classList.add('active');
    });
  }
});

document.getElementById('hostForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const brand = document.getElementById('hostCarBrand').value.trim();
  hostModal.classList.remove('active');
  e.target.reset();
  showToast(`¡Solicitud enviada! El equipo Cartop validará tu ${brand} en menos de 24h.`);
});

// Cerrar modales
document.querySelectorAll('.modal-close').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.getElementById(btn.dataset.close).classList.remove('active');
  });
});

document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) backdrop.classList.remove('active');
  });
});

// Acordeón FAQ
document.querySelectorAll('.faq-question').forEach((question) => {
  question.addEventListener('click', () => {
    const item = question.parentElement;
    item.classList.toggle('open');
    const symbol = question.querySelector('span');
    symbol.textContent = item.classList.contains('open') ? '−' : '+';
  });
});

// Menú móvil
document.getElementById('menuToggle').addEventListener('click', () => {
  document.getElementById('navLinks').classList.toggle('open');
});

// Inicialización
initDefaultDates();
renderCars();
updateEarningsCalculator();