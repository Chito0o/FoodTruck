// ================= ESTADO INICIAL DEL SISTEMA (CON DATOS DE PRUEBA) =================
let currentRole = 'cajero';
let currentMenuFilter = 'todos';
let orderCounter = 5;
let cashierCompletedCompact = null; // null = automático (compacto si >= 4), true/false = manual
let kitchenCompletedCompact = null;

// ================= INSUMOS CON UNIDAD DE COMPRA, RENDIMIENTO Y PRECIO EXTRA =================
let supplies = [
  { id: 1, name: 'Pan Brioche', unit: 'unid', purchaseUnit: 'Bolsa (12 unid)', portionsPerUnit: 12, stock: 38, min: 15, extraPrice: 500 },
  { id: 2, name: 'Carne Vacuno 150g', unit: 'unid', purchaseUnit: 'Caja (10 unid)', portionsPerUnit: 10, stock: 32, min: 12, extraPrice: 1500 },
  { id: 3, name: 'Queso Cheddar', unit: 'láminas', purchaseUnit: 'Paquete (24 láminas)', portionsPerUnit: 24, stock: 48, min: 20, extraPrice: 600 },
  { id: 4, name: 'Tocino Ahumado', unit: 'tiras', purchaseUnit: 'Paquete (15 tiras)', portionsPerUnit: 15, stock: 7, min: 12, extraPrice: 800 },      // BAJO STOCK
  { id: 5, name: 'Palta Molida', unit: 'porciones', purchaseUnit: 'Kg de palta', portionsPerUnit: 8, stock: 5, min: 10, extraPrice: 700 },          // BAJO STOCK
  { id: 6, name: 'Tomate', unit: 'porciones', purchaseUnit: 'Tomate entero', portionsPerUnit: 6, stock: 24, min: 10, extraPrice: 300 },
  { id: 7, name: 'Cebolla Caramelizada', unit: 'porciones', purchaseUnit: 'Kg de cebolla', portionsPerUnit: 10, stock: 19, min: 8, extraPrice: 400 },
  { id: 8, name: 'Bebida Lata 350cc', unit: 'unid', purchaseUnit: 'Pack (6 latas)', portionsPerUnit: 6, stock: 44, min: 15, extraPrice: 1500 },
  { id: 9, name: 'Agua Mineral 500cc', unit: 'unid', purchaseUnit: 'Pack (6 botellas)', portionsPerUnit: 6, stock: 36, min: 12, extraPrice: 1200 },
  { id: 10, name: 'Jugo Natural 350cc', unit: 'unid', purchaseUnit: 'Caja (6 jugos)', portionsPerUnit: 6, stock: 6, min: 10, extraPrice: 2000 },     // BAJO STOCK
  { id: 11, name: 'Lechuga', unit: 'porciones', purchaseUnit: 'Cabeza de lechuga', portionsPerUnit: 10, stock: 30, min: 10, extraPrice: 300 }
];

// Historial de conteos físicos semanales (RF07)
let physicalCountHistory = [
  {
    id: 1,
    timestamp: '03-12-2026 09:30',
    supplyId: 4,
    supplyName: 'Tocino Ahumado',
    unit: 'tiras',
    previousStock: 10,
    physicalStock: 7,
    diff: -3
  },
  {
    id: 2,
    timestamp: '03-12-2026 09:30',
    supplyId: 3,
    supplyName: 'Queso Cheddar',
    unit: 'láminas',
    previousStock: 46,
    physicalStock: 48,
    diff: 2
  }
];

// Insumos excluidos como ingredientes anexos en hamburguesas (envases y bebidas)
const EXCLUDED_BURGER_EXTRA_SUPPLY_IDS = [1, 8, 9, 10];

let menuProducts = [
  {
    id: 1,
    icon: '🍔',
    name: 'Hamburguesa Clásica',
    category: 'Hamburguesas',
    price: 4500,
    prepTime: 6,
    recipe: [
      { supplyId: 1, name: 'Pan Brioche', qty: 1 },
      { supplyId: 2, name: 'Carne Vacuno 150g', qty: 1 },
      { supplyId: 6, name: 'Tomate', qty: 1 },
      { supplyId: 11, name: 'Lechuga', qty: 1 }
    ]
  },
  {
    id: 2,
    icon: '🥓',
    name: 'Hamburguesa Queso Tocino',
    category: 'Hamburguesas',
    price: 5500,
    prepTime: 8,
    recipe: [
      { supplyId: 1, name: 'Pan Brioche', qty: 1 },
      { supplyId: 2, name: 'Carne Vacuno 150g', qty: 1 },
      { supplyId: 3, name: 'Queso Cheddar', qty: 2 },
      { supplyId: 4, name: 'Tocino Ahumado', qty: 2 }
    ]
  },
  {
    id: 3,
    icon: '🥑',
    name: 'Hamburguesa Italiana',
    category: 'Hamburguesas',
    price: 5200,
    prepTime: 7,
    recipe: [
      { supplyId: 1, name: 'Pan Brioche', qty: 1 },
      { supplyId: 2, name: 'Carne Vacuno 150g', qty: 1 },
      { supplyId: 5, name: 'Palta Molida', qty: 1 },
      { supplyId: 6, name: 'Tomate', qty: 1 },
      { supplyId: 11, name: 'Lechuga', qty: 1 }
    ]
  },
  {
    id: 4,
    icon: '🔥',
    name: 'Hamburguesa BBQ Crispy',
    category: 'Hamburguesas',
    price: 5900,
    prepTime: 9,
    recipe: [
      { supplyId: 1, name: 'Pan Brioche', qty: 1 },
      { supplyId: 2, name: 'Carne Vacuno 150g', qty: 1 },
      { supplyId: 3, name: 'Queso Cheddar', qty: 1 },
      { supplyId: 7, name: 'Cebolla Caramelizada', qty: 1 }
    ]
  },
  {
    id: 5,
    icon: '🥤',
    name: 'Bebida Lata 350cc',
    category: 'Bebidas',
    price: 1500,
    prepTime: 1,
    recipe: [{ supplyId: 8, name: 'Bebida Lata 350cc', qty: 1 }]
  },
  {
    id: 6,
    icon: '💧',
    name: 'Agua Mineral 500cc',
    category: 'Bebidas',
    price: 1200,
    prepTime: 1,
    recipe: [{ supplyId: 9, name: 'Agua Mineral 500cc', qty: 1 }]
  },
  {
    id: 7,
    icon: '🧃',
    name: 'Jugo Natural 350cc',
    category: 'Bebidas',
    price: 2000,
    prepTime: 2,
    recipe: [{ supplyId: 10, name: 'Jugo Natural 350cc', qty: 1 }]
  }
];

let cart = [];
let editingOrderId = null; // Controla si el Cajero está editando una orden ya creada
let selectedProductForModal = null;
let modalIngredientsState = [];
let recipeBuilderItems = [];
let editingProductId = null; // Controla si el Admin está editando un producto existente
let editingUserId = null;    // Controla si el Admin de Sistema está editando un usuario existente

// Pedidos precargados (completados y activos de distintos tipos, con isoDate para filtros HU10)
let orders = [
  {
    id: 1,
    number: '#001',
    customer: 'Fernanda Muñoz',
    timestamp: '07-12-2026 11:40',
    isoDate: '2026-12-07',
    status: 'Lista para entrega',
    maxPrepTime: 8,
    discountPct: 0,
    total: 7000,
    items: [
      {
        name: 'Hamburguesa Queso Tocino',
        price: 5500,
        prepTime: 8,
        modText: 'Sin Tocino Ahumado',
        recipeUsed: [
          { supplyId: 1, qty: 1 },
          { supplyId: 2, qty: 1 },
          { supplyId: 3, qty: 2 }
        ]
      },
      {
        name: 'Bebida Lata 350cc',
        price: 1500,
        prepTime: 1,
        modText: 'Estándar',
        recipeUsed: [{ supplyId: 8, qty: 1 }]
      }
    ]
  },
  {
    id: 2,
    number: '#002',
    customer: 'Diego Valdés',
    timestamp: '08-12-2026 11:55',
    isoDate: '2026-12-08',
    status: 'Lista para entrega',
    maxPrepTime: 7,
    discountPct: 0,
    total: 7900,
    items: [
      {
        name: 'Hamburguesa Italiana',
        price: 5900,
        prepTime: 7,
        modText: 'Extra Palta Molida (x2 +$700)',
        recipeUsed: [
          { supplyId: 1, qty: 1 },
          { supplyId: 2, qty: 1 },
          { supplyId: 5, qty: 2 },
          { supplyId: 6, qty: 1 },
          { supplyId: 11, qty: 1 }
        ]
      },
      {
        name: 'Jugo Natural 350cc',
        price: 2000,
        prepTime: 2,
        modText: 'Estándar',
        recipeUsed: [{ supplyId: 10, qty: 1 }]
      }
    ]
  },
  {
    id: 3,
    number: '#003',
    customer: 'Camila Torres',
    timestamp: '10-12-2026 12:08',
    isoDate: '2026-12-10',
    status: 'Nueva orden',
    maxPrepTime: 9,
    discountPct: 0,
    total: 5900,
    items: [
      {
        name: 'Hamburguesa BBQ Crispy',
        price: 5900,
        prepTime: 9,
        modText: 'Sin Cebolla Caramelizada, Nota: bien cocida',
        recipeUsed: [
          { supplyId: 1, qty: 1 },
          { supplyId: 2, qty: 1 },
          { supplyId: 3, qty: 1 }
        ]
      }
    ]
  },
  {
    id: 4,
    number: '#004',
    customer: 'Andrés Silva',
    timestamp: '10-12-2026 12:12',
    isoDate: '2026-12-10',
    status: 'Nueva orden',
    maxPrepTime: 1,
    discountPct: 0,
    total: 1200,
    items: [
      {
        name: 'Agua Mineral 500cc',
        price: 1200,
        prepTime: 1,
        modText: 'Estándar',
        recipeUsed: [{ supplyId: 9, qty: 1 }]
      }
    ]
  }
];

let stockAlerts = [
  {
    id: 1,
    supplyName: 'Palta Molida',
    available: 5,
    date: '07-12-2026 11:58',
    attended: false
  },
  {
    id: 2,
    supplyName: 'Tocino Ahumado',
    available: 7,
    date: '07-12-2026 12:05',
    attended: false
  }
];

let users = [
  { id: 1, name: 'Viviana Núñez', role: 'Cajero', password: '1234', active: true },
  { id: 2, name: 'Johana Larrondo', role: 'Operario', password: '1234', active: true },
  { id: 3, name: 'Génesis Sepúlveda', role: 'Administrador', password: '1234', active: true },
  { id: 4, name: 'Nelson Bonomi', role: 'Administrador de sistema', password: '1234', active: true }
];

// ================= UTILIDADES =================
function formatCLP(amount) {
  return '$' + Math.round(amount).toLocaleString('es-CL');
}

function getTodayISODate() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getOrderISODate(ord) {
  if (ord.isoDate) return ord.isoDate;
  const datePart = (ord.timestamp || '').split(' ')[0];
  const parts = datePart.split('-');
  if (parts.length === 3 && parts[2].length === 4) {
    return `${parts[2]}-${parts[1]}-${parts[0]}`;
  }
  return '';
}

function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3200);
}

// Calcula el stock disponible real considerando lo que ya está reservado en el carrito actual
function getAvailableStockForCart(supplyId) {
  const supply = supplies.find(s => s.id === supplyId);
  if (!supply) return 0;

  let effectiveStock = supply.stock;

  if (editingOrderId !== null) {
    const originalOrd = orders.find(o => o.id === editingOrderId);
    if (originalOrd) {
      originalOrd.items.forEach(item => {
        if (Array.isArray(item.recipeUsed)) {
          item.recipeUsed.forEach(r => {
            if (r.supplyId === supplyId) effectiveStock += r.qty;
          });
        }
      });
    }
  }

  let reservedInCart = 0;
  cart.forEach(item => {
    if (Array.isArray(item.recipeUsed)) {
      item.recipeUsed.forEach(r => {
        if (r.supplyId === supplyId) reservedInCart += r.qty;
      });
    }
  });

  return Math.max(0, effectiveStock - reservedInCart);
}

// ================= NAVEGACIÓN Y LOGIN HÍBRIDO =================
const roleConfig = {
  cajero: {
    label: 'Cajero',
    tabs: [{ id: 'view-cajero', title: 'Punto de Venta (POS)' }]
  },
  operario: {
    label: 'Operario',
    tabs: [
      { id: 'view-operario-comandas', title: 'Comandas Cocina' },
      { id: 'view-operario-recetario', title: 'Recetario y Menú' },
      { id: 'view-inventario', title: 'Control de Inventario' }
    ]
  },
  administrador: {
    label: 'Administrador',
    tabs: [
      { id: 'view-admin-menu', title: 'Menú y Recetas' },
      { id: 'view-inventario', title: 'Inventario y Stock' },
      { id: 'view-admin-reportes', title: 'Alertas y Reportes' }
    ]
  },
  sysadmin: {
    label: 'Administrador de Sistema',
    tabs: [{ id: 'view-sysadmin', title: 'Usuarios y Respaldo de Órdenes' }]
  }
};

const roleNameToKey = {
  'Cajero': 'cajero',
  'Operario': 'operario',
  'Administrador': 'administrador',
  'Administrador de sistema': 'sysadmin'
};

function handleCredentialLogin(e) {
  e.preventDefault();
  const inputUser = document.getElementById('login-user').value.trim();
  const inputPass = document.getElementById('login-pass').value.trim();
  const errorBox = document.getElementById('login-error');

  if (!inputUser || !inputPass) {
    errorBox.textContent = 'Debes ingresar tu identificación y contraseña.';
    errorBox.classList.remove('hidden');
    return;
  }

  // Buscar coincidencia exacta o parcial por nombre en los usuarios registrados
  const matchedUser = users.find(u =>
    u.name.toLowerCase().includes(inputUser.toLowerCase()) ||
    u.role.toLowerCase() === inputUser.toLowerCase()
  );

  if (matchedUser) {
    if (!matchedUser.active) {
      errorBox.textContent = `Acceso denegado: la cuenta de "${matchedUser.name}" está inactiva.`;
      errorBox.classList.remove('hidden');
      return;
    }

    if (matchedUser.password && matchedUser.password !== inputPass) {
      errorBox.textContent = 'Contraseña incorrecta. Verifica tu clave e intenta nuevamente.';
      errorBox.classList.remove('hidden');
      return;
    }

    errorBox.classList.add('hidden');
    const mappedRole = roleNameToKey[matchedUser.role] || 'cajero';
    loginAs(mappedRole, matchedUser.name);
    showToast(`Bienvenido/a, ${matchedUser.name}`);
  } else {
    errorBox.textContent = 'Usuario no registrado en el sistema.';
    errorBox.classList.remove('hidden');
  }
}

function loginAs(role, displayUser = null) {
  currentRole = role;
  document.getElementById('login-screen').classList.add('app-hidden');
  document.getElementById('app-shell').classList.remove('app-hidden');
  document.getElementById('quick-role-select').value = role;

  const badgeText = displayUser
    ? `Rol: ${roleConfig[role].label} (${displayUser})`
    : `Rol: ${roleConfig[role].label}`;
  document.getElementById('active-role-badge').textContent = badgeText;

  const loginForm = document.getElementById('login-form');
  if (loginForm) loginForm.reset();

  const tabsNav = document.getElementById('role-tabs');
  tabsNav.innerHTML = '';

  roleConfig[role].tabs.forEach((tab, idx) => {
    const btn = document.createElement('button');
    btn.className = 'tab-btn' + (idx === 0 ? ' active' : '');
    btn.textContent = tab.title;
    btn.onclick = () => switchTab(tab.id, btn);
    tabsNav.appendChild(btn);
  });

  switchTab(roleConfig[role].tabs[0].id);
  refreshAllViews();
}

function logout() {
  const errorBox = document.getElementById('login-error');
  if (errorBox) errorBox.classList.add('hidden');
  document.getElementById('app-shell').classList.add('app-hidden');
  document.getElementById('login-screen').classList.remove('app-hidden');
}

function switchTab(sectionId, clickedBtn = null) {
  document.querySelectorAll('.view-section').forEach(sec => sec.classList.remove('active'));
  document.getElementById(sectionId).classList.add('active');

  if (clickedBtn) {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    clickedBtn.classList.add('active');
  }
}

function refreshAllViews() {
  renderPOSMenu();
  renderCashierActiveOrders();
  renderCart();
  renderKitchenOrders();
  renderOperarioRecipes();
  renderInventoryViews();
  renderAdminMenu();
  renderReportsAndAlerts();
  renderSysAdmin();
}

// ================= MÓDULO CAJERO (POS + EXTRAS + VALIDACIÓN STOCK + EDICIÓN/ELIMINACIÓN) =================
function filterMenu(category, btn) {
  currentMenuFilter = category;
  document.querySelectorAll('.pill').forEach(p => p.classList.remove('active'));
  btn.classList.add('active');
  renderPOSMenu();
}

function renderPOSMenu() {
  const grid = document.getElementById('pos-menu-grid');
  grid.innerHTML = '';

  const filtered = currentMenuFilter === 'todos'
    ? menuProducts
    : menuProducts.filter(p => p.category === currentMenuFilter);

  filtered.forEach(prod => {
    const missingBase = prod.recipe.filter(ing => getAvailableStockForCart(ing.supplyId) < ing.qty);
    const isDepleted = missingBase.length > 0;

    const card = document.createElement('div');
    card.className = `product-card ${isDepleted ? 'out-of-stock-card' : ''}`;
    card.onclick = () => openCustomizerModal(prod);
    card.innerHTML = `
      <div>
        <div class="prod-top-row">
          <span class="prod-icon">${prod.icon || '🍔'}</span>
          <span class="prod-cat">${isDepleted ? '🚫 SIN INSUMOS' : prod.category}</span>
        </div>
        <h3>${prod.name}</h3>
      </div>
      <div class="prod-meta">
        <span class="prod-price">${formatCLP(prod.price)}</span>
        <span class="prod-time">⏱ ${prod.prepTime} min</span>
      </div>
    `;
    grid.appendChild(card);
  });
}

function toggleCompletedView(section) {
  const completedCount = orders.filter(o => o.status === 'Lista para entrega').length;
  if (section === 'cashier') {
    const current = getIsCompactMode('cashier', completedCount);
    cashierCompletedCompact = !current;
    renderCashierActiveOrders();
  } else {
    const current = getIsCompactMode('kitchen', completedCount);
    kitchenCompletedCompact = !current;
    renderKitchenOrders();
  }
}

function getIsCompactMode(section, count) {
  const manualSetting = section === 'cashier' ? cashierCompletedCompact : kitchenCompletedCompact;
  if (manualSetting !== null) return manualSetting;
  return count >= 4;
}

function renderCashierActiveOrders() {
  const activeContainer = document.getElementById('cashier-active-orders');
  const completedContainer = document.getElementById('cashier-completed-orders');
  const countSpan = document.getElementById('cashier-completed-count');
  const toggleBtn = document.getElementById('btn-toggle-cashier-view');

  activeContainer.innerHTML = '';
  completedContainer.innerHTML = '';

  const reversed = [...orders].reverse();
  const activeOrders = reversed.filter(o => o.status !== 'Lista para entrega');
  const completedOrders = reversed.filter(o => o.status === 'Lista para entrega');

  countSpan.textContent = completedOrders.length;

  if (activeOrders.length === 0) {
    activeContainer.innerHTML = '<p class="subtitle">No hay pedidos pendientes en cocina.</p>';
  } else {
    activeOrders.forEach(ord => {
      const itemsSummary = ord.items
        .map(i => `${i.name}${i.modText && i.modText !== 'Estándar' ? ` (${i.modText})` : ''}`)
        .join(', ');
      const isEditingThis = editingOrderId === ord.id;

      activeContainer.innerHTML += `
        <div class="mini-order-card ${isEditingThis ? 'editing-order' : ''}">
          <div>
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:4px; gap:6px;">
              <strong>${ord.number} – ${ord.customer}</strong>
              <span class="status-badge status-new">${isEditingThis ? 'Editando...' : ord.status}</span>
            </div>
            <small class="subtitle">${itemsSummary}</small>
            <div style="margin-top:4px; font-size:0.8rem;"><strong>Total: ${formatCLP(ord.total)}</strong></div>
          </div>
          <div class="mini-order-actions">
            <button type="button" class="btn-secondary btn-xs" onclick="editExistingOrder(${ord.id})">✏️ Editar</button>
            <button type="button" class="btn-danger-outline btn-xs" onclick="deleteExistingOrder(${ord.id})">🗑️ Eliminar</button>
          </div>
        </div>
      `;
    });
  }

  const isCompact = getIsCompactMode('cashier', completedOrders.length);
  toggleBtn.textContent = isCompact ? 'Ver como Tarjetas' : 'Vista Lista Compacta';
  completedContainer.className = isCompact ? 'stacked-list-mode' : 'active-orders-strip';

  if (completedOrders.length === 0) {
    completedContainer.innerHTML = '<p class="subtitle">Aún no hay pedidos listos para entrega.</p>';
  } else {
    completedOrders.forEach(ord => {
      const detailedItems = ord.items
        .map(i => `${i.name}${i.modText && i.modText !== 'Estándar' ? ` (${i.modText})` : ''}`)
        .join(' • ');

      if (isCompact) {
        completedContainer.innerHTML += `
          <div class="stacked-order-row">
            <div class="stacked-order-main">
              <strong>${ord.number} – ${ord.customer}</strong>
              <span class="stacked-order-items">${detailedItems}</span>
            </div>
            <div class="stacked-order-meta">
              <small class="subtitle">${ord.timestamp.slice(11)}</small>
              <span class="status-badge status-ready">${ord.status}</span>
            </div>
          </div>
        `;
      } else {
        completedContainer.innerHTML += `
          <div class="mini-order-card ready">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:4px;">
              <strong>${ord.number} – ${ord.customer}</strong>
              <span class="status-badge status-ready">${ord.status}</span>
            </div>
            <small class="subtitle">${detailedItems}</small>
          </div>
        `;
      }
    });
  }
}

function restoreOrderStock(orderItems) {
  orderItems.forEach(item => {
    if (Array.isArray(item.recipeUsed)) {
      item.recipeUsed.forEach(r => {
        const supply = supplies.find(s => s.id === r.supplyId);
        if (supply) {
          supply.stock += r.qty;
        }
      });
    }
  });
}

function editExistingOrder(orderId) {
  const ord = orders.find(o => o.id === orderId);
  if (!ord) return;

  editingOrderId = ord.id;
  document.getElementById('customer-name').value = ord.customer;
  document.getElementById('discount-select').value = String(ord.discountPct || 0);

  cart = ord.items.map(item => ({
    ...item,
    recipeUsed: Array.isArray(item.recipeUsed) ? item.recipeUsed.map(r => ({ ...r })) : []
  }));

  refreshAllViews();
  showToast(`Editando orden ${ord.number}. Modifica productos y presiona "Guardar Cambios".`);
}

function cancelEditOrder() {
  editingOrderId = null;
  clearCart();
  refreshAllViews();
  showToast('Edición de orden cancelada');
}

function deleteExistingOrder(orderId) {
  const idx = orders.findIndex(o => o.id === orderId);
  if (idx === -1) return;

  const ord = orders[idx];
  if (!confirm(`¿Seguro que deseas eliminar la orden ${ord.number} de ${ord.customer}? Se devolverán sus insumos al inventario.`)) {
    return;
  }

  restoreOrderStock(ord.items);

  if (editingOrderId === ord.id) {
    editingOrderId = null;
    clearCart();
  }

  orders.splice(idx, 1);
  refreshAllViews();
  showToast(`Orden ${ord.number} eliminada e insumos devueltos al inventario`);
}

function openCustomizerModal(product) {
  const missingIngredients = product.recipe.filter(ing => getAvailableStockForCart(ing.supplyId) < ing.qty);

  if (missingIngredients.length > 0) {
    const names = missingIngredients.map(m => m.name).join(', ');
    const alertMsg = `⚠️ No se puede agregar "${product.name}": insumo agotado o insuficiente (${names}).`;
    alert(alertMsg);
    showToast(alertMsg);
    return;
  }

  selectedProductForModal = product;
  document.getElementById('modal-prod-title').textContent = `${product.icon || ''} ${product.name}`;
  document.getElementById('modal-custom-note').value = '';

  const baseItems = product.recipe.map(ing => {
    const supply = supplies.find(s => s.id === ing.supplyId);
    const available = getAvailableStockForCart(ing.supplyId);
    return {
      supplyId: ing.supplyId,
      name: ing.name,
      baseQty: ing.qty,
      currentQty: ing.qty,
      extraPrice: supply ? (supply.extraPrice || 500) : 500,
      maxAvailable: available,
      isExtraOption: false
    };
  });

  let annexedItems = [];
  if (product.category === 'Hamburguesas') {
    const baseIds = new Set(product.recipe.map(r => r.supplyId));
    annexedItems = supplies
      .filter(s => !baseIds.has(s.id) && !EXCLUDED_BURGER_EXTRA_SUPPLY_IDS.includes(s.id))
      .map(s => ({
        supplyId: s.id,
        name: s.name,
        baseQty: 0,
        currentQty: 0,
        extraPrice: s.extraPrice || 500,
        maxAvailable: getAvailableStockForCart(s.id),
        isExtraOption: true
      }));
  }

  modalIngredientsState = [...baseItems, ...annexedItems];

  renderModalIngredients();
  document.getElementById('customizer-modal').classList.remove('hidden');
}

function calculateModalItemTotal() {
  if (!selectedProductForModal) return 0;
  let extraCost = 0;

  modalIngredientsState.forEach(ing => {
    if (ing.currentQty > ing.baseQty) {
      extraCost += (ing.currentQty - ing.baseQty) * ing.extraPrice;
    }
  });

  return selectedProductForModal.price + extraCost;
}

function renderModalIngredients() {
  const container = document.getElementById('modal-ingredients-list');
  container.innerHTML = '';

  const baseGroup = modalIngredientsState.filter(i => !i.isExtraOption);
  const extraGroup = modalIngredientsState.filter(i => i.isExtraOption);

  if (baseGroup.length > 0) {
    const header = document.createElement('div');
    header.className = 'modal-section-label';
    header.textContent = 'Ingredientes de la Receta Base';
    container.appendChild(header);
  }

  modalIngredientsState.forEach((ing, idx) => {
    if (ing.isExtraOption && idx === baseGroup.length && extraGroup.length > 0) {
      const extraHeader = document.createElement('div');
      extraHeader.className = 'modal-section-label';
      extraHeader.textContent = '➕ Agregar Ingredientes Extra (Anexos a la receta)';
      container.appendChild(extraHeader);
    }

    const extraUnits = Math.max(0, ing.currentQty - ing.baseQty);
    const extraChargeText = extraUnits > 0
      ? `<span style="color:#16a34a; font-weight:700; margin-left:6px;">+${formatCLP(extraUnits * ing.extraPrice)}</span>`
      : '';

    const isOutOfStock = ing.maxAvailable === 0;
    const stockTag = isOutOfStock
      ? `<span style="color:#dc2626; font-weight:700;"> • 🚫 Agotado (0 disp.)</span>`
      : `<span class="subtitle"> • Disp: ${ing.maxAvailable}</span>`;

    const subLabel = ing.isExtraOption
      ? `(Extra: +${formatCLP(ing.extraPrice)} c/u${stockTag})`
      : `(Base: ${ing.baseQty} | Extra: +${formatCLP(ing.extraPrice)} c/u${stockTag})`;

    const canIncrease = ing.currentQty < ing.maxAvailable && ing.currentQty < 8;
    const canDecrease = ing.currentQty > 0;

    const row = document.createElement('div');
    row.className = `ing-row ${isOutOfStock ? 'ing-depleted' : ''}`;
    row.innerHTML = `
      <div>
        <strong>${ing.name}</strong> <small class="subtitle">${subLabel}</small>
        ${extraChargeText}
      </div>
      <div class="qty-stepper">
        <button type="button" class="step-btn" onclick="changeIngQty(${idx}, -1)" ${!canDecrease ? 'disabled' : ''}>-</button>
        <span><strong>${ing.currentQty}</strong></span>
        <button type="button" class="step-btn" onclick="changeIngQty(${idx}, 1)" ${!canIncrease ? 'disabled' : ''}>+</button>
      </div>
    `;
    container.appendChild(row);
  });

  const livePriceEl = document.getElementById('modal-live-price');
  if (livePriceEl) {
    livePriceEl.textContent = formatCLP(calculateModalItemTotal());
  }
}

function changeIngQty(index, delta) {
  const ing = modalIngredientsState[index];
  const next = ing.currentQty + delta;

  if (delta > 0 && next > ing.maxAvailable) {
    showToast(`⚠️ Stock insuficiente de ${ing.name}: solo quedan ${ing.maxAvailable} disponibles`);
    return;
  }

  if (next >= 0 && next <= 8) {
    ing.currentQty = next;
    renderModalIngredients();
  }
}

function closeModal() {
  document.getElementById('customizer-modal').classList.add('hidden');
}

function confirmAddToCart() {
  for (const ing of modalIngredientsState) {
    if (ing.currentQty > ing.maxAvailable) {
      showToast(`⚠️ No hay suficiente stock de ${ing.name} (disponible: ${ing.maxAvailable})`);
      return;
    }
  }

  const mods = [];
  let extraChargeTotal = 0;

  modalIngredientsState.forEach(ing => {
    if (!ing.isExtraOption && ing.currentQty === 0) {
      mods.push(`Sin ${ing.name}`);
    } else if (ing.currentQty > ing.baseQty) {
      const addedUnits = ing.currentQty - ing.baseQty;
      const charge = addedUnits * ing.extraPrice;
      extraChargeTotal += charge;
      mods.push(`Extra ${ing.name} (x${ing.currentQty} +${formatCLP(charge)})`);
    } else if (!ing.isExtraOption && ing.currentQty < ing.baseQty) {
      mods.push(`Menos ${ing.name} (x${ing.currentQty})`);
    }
  });

  const note = document.getElementById('modal-custom-note').value.trim();
  if (note) mods.push(`Nota: ${note}`);

  const finalItemPrice = selectedProductForModal.price + extraChargeTotal;

  const usedSupplies = modalIngredientsState
    .filter(i => i.currentQty > 0)
    .map(i => ({ supplyId: i.supplyId, qty: i.currentQty }));

  cart.push({
    name: selectedProductForModal.name,
    basePrice: selectedProductForModal.price,
    price: finalItemPrice,
    prepTime: selectedProductForModal.prepTime,
    modText: mods.length > 0 ? mods.join(', ') : 'Estándar',
    recipeUsed: usedSupplies
  });

  closeModal();
  renderPOSMenu();
  renderCart();
  showToast(`Producto agregado (${formatCLP(finalItemPrice)})`);
}

function renderCart() {
  const titleEl = document.getElementById('cart-panel-title');
  const numberEl = document.getElementById('next-order-number');
  const secBtn = document.getElementById('btn-cart-secondary');
  const priBtn = document.getElementById('btn-cart-primary');

  if (editingOrderId !== null) {
    const ord = orders.find(o => o.id === editingOrderId);
    titleEl.textContent = 'Editando Orden';
    numberEl.textContent = ord ? ord.number : '';
    secBtn.textContent = 'Cancelar';
    priBtn.textContent = 'Guardar Cambios';
  } else {
    titleEl.textContent = 'Orden Actual';
    numberEl.textContent = '#' + String(orderCounter).padStart(3, '0');
    secBtn.textContent = 'Limpiar';
    priBtn.textContent = 'Confirmar Orden';
  }

  const list = document.getElementById('cart-items-list');

  if (cart.length === 0) {
    list.innerHTML = '<p class="empty-msg">Selecciona productos del menú para armar el pedido.</p>';
  } else {
    list.innerHTML = '';
    cart.forEach((item, idx) => {
      const div = document.createElement('div');
      div.className = 'cart-item';
      div.innerHTML = `
        <div>
          <strong>${item.name}</strong>
          <span class="cart-item-mod">${item.modText}</span>
        </div>
        <div>
          <span><strong>${formatCLP(item.price)}</strong></span>
          <button class="remove-item-btn" onclick="removeCartItem(${idx})">✕</button>
        </div>
      `;
      list.appendChild(div);
    });
  }

  const subtotal = cart.reduce((acc, item) => acc + item.price, 0);
  const discountPct = Number(document.getElementById('discount-select').value);
  const discountAmount = Math.round(subtotal * (discountPct / 100));
  const total = subtotal - discountAmount;

  document.getElementById('cart-subtotal').textContent = formatCLP(subtotal);
  document.getElementById('cart-discount').textContent = '-' + formatCLP(discountAmount);
  document.getElementById('cart-total').textContent = formatCLP(total);
}

function removeCartItem(index) {
  cart.splice(index, 1);
  renderPOSMenu();
  renderCart();
}

function handleCartSecondaryAction() {
  if (editingOrderId !== null) {
    cancelEditOrder();
  } else {
    clearCart();
  }
}

function clearCart() {
  cart = [];
  document.getElementById('customer-name').value = '';
  document.getElementById('discount-select').value = '0';
  renderPOSMenu();
  renderCart();
}

function confirmOrder() {
  const customer = document.getElementById('customer-name').value.trim();
  if (!customer) {
    showToast('Ingresa el nombre del cliente antes de confirmar');
    return;
  }
  if (cart.length === 0) {
    showToast('Agrega al menos un producto a la orden');
    return;
  }

  const requiredMap = {};
  cart.forEach(item => {
    item.recipeUsed.forEach(r => {
      requiredMap[r.supplyId] = (requiredMap[r.supplyId] || 0) + r.qty;
    });
  });

  for (const [supIdStr, neededQty] of Object.entries(requiredMap)) {
    const supId = Number(supIdStr);
    const sup = supplies.find(s => s.id === supId);
    if (!sup) continue;

    let availableInSystem = sup.stock;
    if (editingOrderId !== null) {
      const originalOrd = orders.find(o => o.id === editingOrderId);
      if (originalOrd) {
        originalOrd.items.forEach(item => {
          item.recipeUsed.forEach(r => {
            if (r.supplyId === supId) availableInSystem += r.qty;
          });
        });
      }
    }

    if (neededQty > availableInSystem) {
      const msg = `⚠️ Stock insuficiente de "${sup.name}" (requerido: ${neededQty}, disponible: ${availableInSystem}).`;
      alert(msg);
      showToast(msg);
      return;
    }
  }

  const subtotal = cart.reduce((acc, item) => acc + item.price, 0);
  const discountPct = Number(document.getElementById('discount-select').value);
  const total = subtotal - Math.round(subtotal * (discountPct / 100));
  const maxPrepTime = Math.max(...cart.map(i => i.prepTime));

  if (editingOrderId !== null) {
    const existingOrder = orders.find(o => o.id === editingOrderId);
    if (existingOrder) {
      restoreOrderStock(existingOrder.items);

      cart.forEach(item => {
        item.recipeUsed.forEach(r => {
          const supply = supplies.find(s => s.id === r.supplyId);
          if (supply) {
            supply.stock = Math.max(0, supply.stock - r.qty);
          }
        });
      });

      existingOrder.customer = customer;
      existingOrder.discountPct = discountPct;
      existingOrder.maxPrepTime = maxPrepTime;
      existingOrder.total = total;
      existingOrder.items = [...cart];

      const updatedNumber = existingOrder.number;
      editingOrderId = null;
      clearCart();
      refreshAllViews();
      showToast(`Orden ${updatedNumber} actualizada e inventario recalculado`);
      return;
    }
  }

  cart.forEach(item => {
    item.recipeUsed.forEach(r => {
      const supply = supplies.find(s => s.id === r.supplyId);
      if (supply) {
        supply.stock = Math.max(0, supply.stock - r.qty);
      }
    });
  });

  const now = new Date();
  const formattedDate = now.toLocaleDateString('es-CL') + ' ' + now.toTimeString().slice(0, 5);

  orders.push({
    id: orderCounter,
    number: '#' + String(orderCounter).padStart(3, '0'),
    customer,
    timestamp: formattedDate,
    isoDate: getTodayISODate(),
    status: 'Nueva orden',
    maxPrepTime,
    discountPct,
    total,
    items: [...cart]
  });

  orderCounter++;
  clearCart();
  refreshAllViews();
  showToast('Orden confirmada, inventario descontado y enviada a cocina');
}

// ================= MÓDULO OPERARIO: COCINA Y RECETARIO =================
function renderKitchenOrders() {
  const activeGrid = document.getElementById('kitchen-orders-grid');
  const completedGrid = document.getElementById('kitchen-completed-orders');
  const countSpan = document.getElementById('kitchen-completed-count');
  const toggleBtn = document.getElementById('btn-toggle-kitchen-view');

  activeGrid.innerHTML = '';
  completedGrid.innerHTML = '';

  const activeOrders = orders
    .filter(o => o.status !== 'Lista para entrega')
    .sort((a, b) => a.maxPrepTime - b.maxPrepTime);

  const completedOrders = orders
    .filter(o => o.status === 'Lista para entrega')
    .reverse();

  countSpan.textContent = completedOrders.length;

  if (activeOrders.length === 0) {
    activeGrid.innerHTML = '<p class="subtitle">Todas las comandas están al día. No hay pedidos pendientes.</p>';
  } else {
    activeOrders.forEach(ord => {
      const card = document.createElement('div');
      card.className = 'order-ticket';

      const itemsHtml = ord.items
        .map(i => `<li><strong>${i.name}</strong> <br><small class="red-text">${i.modText}</small></li>`)
        .join('');

      card.innerHTML = `
        <div class="ticket-top">
          <strong>Orden ${ord.number} – ${ord.customer}</strong>
          <span class="status-badge status-new">${ord.status}</span>
        </div>
        <small>⏱ Tiempo est.: <strong>${ord.maxPrepTime} min</strong> | ${ord.timestamp}</small>
        <ul class="ticket-items">${itemsHtml}</ul>
        <button class="btn-primary full-width" onclick="markOrderReady(${ord.id})">Marcar Lista para Entrega</button>
      `;
      activeGrid.appendChild(card);
    });
  }

  const isCompact = getIsCompactMode('kitchen', completedOrders.length);
  toggleBtn.textContent = isCompact ? 'Ver como Tarjetas' : 'Vista Lista Compacta';
  completedGrid.className = isCompact ? 'stacked-list-mode' : 'orders-grid';

  if (completedOrders.length === 0) {
    completedGrid.innerHTML = '<p class="subtitle">No hay comandas completadas aún.</p>';
  } else {
    completedOrders.forEach(ord => {
      const detailedItems = ord.items
        .map(i => `<strong>${i.name}</strong> (${i.modText})`)
        .join(' | ');

      if (isCompact) {
        completedGrid.innerHTML += `
          <div class="stacked-order-row">
            <div class="stacked-order-main">
              <div><strong>Orden ${ord.number} – ${ord.customer}</strong> <small class="subtitle">(${ord.timestamp})</small></div>
              <div class="stacked-order-items">${detailedItems}</div>
            </div>
            <div class="stacked-order-meta">
              <span class="status-badge status-ready">Entregada / Lista</span>
            </div>
          </div>
        `;
      } else {
        const itemsHtml = ord.items
          .map(i => `<li><strong>${i.name}</strong> <br><small class="red-text">${i.modText}</small></li>`)
          .join('');

        completedGrid.innerHTML += `
          <div class="order-ticket ready">
            <div class="ticket-top">
              <strong>Orden ${ord.number} – ${ord.customer}</strong>
              <span class="status-badge status-ready">${ord.status}</span>
            </div>
            <small>⏱ Tiempo est.: <strong>${ord.maxPrepTime} min</strong> | ${ord.timestamp}</small>
            <ul class="ticket-items">${itemsHtml}</ul>
            <button class="btn-secondary full-width" disabled>Entregada / Lista</button>
          </div>
        `;
      }
    });
  }
}

function markOrderReady(orderId) {
  const ord = orders.find(o => o.id === orderId);
  if (ord) {
    if (editingOrderId === ord.id) {
      editingOrderId = null;
      clearCart();
    }
    ord.status = 'Lista para entrega';
    refreshAllViews();
    showToast(`Orden ${ord.number} marcada como Lista para entrega`);
  }
}

function renderOperarioRecipes() {
  const grid = document.getElementById('operario-recipes-grid');
  grid.innerHTML = '';

  menuProducts.forEach(prod => {
    const ingList = prod.recipe.map(r => `<li>${r.name}: <strong>${r.qty}</strong></li>`).join('');
    const card = document.createElement('div');
    card.className = 'recipe-card';
    card.innerHTML = `
      <span class="prod-cat">${prod.category}</span>
      <h3>${prod.icon || '🍔'} ${prod.name}</h3>
      <small>Tiempo estándar de preparación: <strong>${prod.prepTime} min</strong></small>
      <ul class="recipe-ingredients">${ingList}</ul>
    `;
    grid.appendChild(card);
  });
}

// ================= MÓDULO INVENTARIO (OPERARIO Y ADMIN) =================
function renderInventoryViews() {
  const selectSupply = document.getElementById('supply-select');
  const alertSelect = document.getElementById('alert-supply-select');
  const historyFilter = document.getElementById('count-history-filter');
  const countTbody = document.getElementById('physical-count-tbody');
  const statusTbody = document.getElementById('inventory-status-tbody');

  const previousSelected = selectSupply.value;
  const previousHistoryFilter = historyFilter ? historyFilter.value : 'todos';

  selectSupply.innerHTML = '';
  alertSelect.innerHTML = '';
  if (historyFilter) {
    historyFilter.innerHTML = '<option value="todos">Todos los insumos</option>';
  }
  countTbody.innerHTML = '';
  statusTbody.innerHTML = '';

  document.getElementById('supply-date').valueAsDate = new Date();

  supplies.forEach(sup => {
    const isOut = sup.stock === 0;
    const isLow = sup.stock > 0 && sup.stock <= sup.min;
    const physicalEquiv = (sup.stock / sup.portionsPerUnit).toFixed(1);

    let badgeClass = 'badge-ok';
    let badgeText = 'Óptimo';
    if (isOut) {
      badgeClass = 'badge-out';
      badgeText = '🚫 Sin Stock';
    } else if (isLow) {
      badgeClass = 'badge-low';
      badgeText = '⚠️ Bajo Stock';
    }

    selectSupply.innerHTML += `<option value="${sup.id}">${sup.name} — Ingreso por: ${sup.purchaseUnit}</option>`;
    alertSelect.innerHTML += `<option value="${sup.id}">${sup.name} (Stock: ${sup.stock} ${sup.unit})</option>`;
    if (historyFilter) {
      historyFilter.innerHTML += `<option value="${sup.id}">${sup.name}</option>`;
    }

    countTbody.innerHTML += `
      <tr>
        <td>${sup.name}</td>
        <td>${sup.stock} ${sup.unit}</td>
        <td>
          <input 
            type="number" 
            id="phys-input-${sup.id}" 
            min="0" 
            value="${sup.stock}" 
            oninput="updatePhysicalDiff(${sup.id}, this.value)" 
            style="width:80px" 
          />
        </td>
        <td id="diff-${sup.id}">0</td>
      </tr>
    `;

    statusTbody.innerHTML += `
      <tr class="${(isOut || isLow) ? 'row-low-stock' : ''}">
        <td><strong>${sup.name}</strong></td>
        <td>1 ${sup.purchaseUnit} = ${sup.portionsPerUnit} ${sup.unit}</td>
        <td><strong>${sup.stock} ${sup.unit}</strong></td>
        <td>~ ${physicalEquiv} (${sup.purchaseUnit})</td>
        <td>${sup.min} ${sup.unit}</td>
        <td><span class="${badgeClass}">${badgeText}</span></td>
      </tr>
    `;
  });

  if (previousSelected) {
    selectSupply.value = previousSelected;
  }
  if (historyFilter && previousHistoryFilter) {
    historyFilter.value = previousHistoryFilter;
  }

  updateStockIntakePreview();
  renderPhysicalCountHistory();
}

function renderPhysicalCountHistory() {
  const tbody = document.getElementById('physical-count-history-tbody');
  if (!tbody) return;

  const filterEl = document.getElementById('count-history-filter');
  const selectedSupplyId = filterEl ? filterEl.value : 'todos';

  const filteredRecords = selectedSupplyId === 'todos'
    ? physicalCountHistory
    : physicalCountHistory.filter(rec => String(rec.supplyId) === String(selectedSupplyId));

  tbody.innerHTML = '';

  if (filteredRecords.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="5" class="subtitle" style="text-align:center;">
          No hay conteos físicos registrados para el filtro seleccionado.
        </td>
      </tr>
    `;
    return;
  }

  filteredRecords.forEach(rec => {
    const diffLabel = rec.diff > 0 ? `+${rec.diff} ${rec.unit}` : `${rec.diff} ${rec.unit}`;
    const diffColor = rec.diff < 0 ? '#dc2626' : (rec.diff > 0 ? '#16a34a' : '#1f2937');

    tbody.innerHTML += `
      <tr class="${rec.diff < 0 ? 'row-low-stock' : ''}">
        <td>${rec.timestamp}</td>
        <td><strong>${rec.supplyName}</strong></td>
        <td>${rec.previousStock} ${rec.unit}</td>
        <td><strong>${rec.physicalStock} ${rec.unit}</strong></td>
        <td style="color:${diffColor}; font-weight:700;">${diffLabel}</td>
      </tr>
    `;
  });
}

function updateStockIntakePreview() {
  const selectEl = document.getElementById('supply-select');
  const qtyInput = document.getElementById('supply-qty');
  const labelEl = document.getElementById('supply-qty-label');
  const previewEl = document.getElementById('supply-conversion-preview');

  if (!selectEl.value) return;

  const sup = supplies.find(s => s.id === Number(selectEl.value));
  const qty = Number(qtyInput.value) || 0;

  if (sup) {
    labelEl.textContent = `Cantidad recibida (${sup.purchaseUnit})`;
    const totalAdded = qty * sup.portionsPerUnit;

    if (qty > 0) {
      previewEl.innerHTML = `
        Rendimiento: 1 ${sup.purchaseUnit} = <strong>${sup.portionsPerUnit} ${sup.unit}</strong>.<br>
        Se sumarán <strong>+${totalAdded} ${sup.unit}</strong> al inventario de cocina.
      `;
    } else {
      previewEl.innerHTML = `
        Rendimiento configurado: 1 ${sup.purchaseUnit} rinde <strong>${sup.portionsPerUnit} ${sup.unit}</strong>.
      `;
    }
  }
}

function updatePhysicalDiff(supplyId, physicalVal) {
  const sup = supplies.find(s => s.id === supplyId);
  if (sup) {
    const parsedVal = physicalVal === '' ? sup.stock : Number(physicalVal);
    const diff = parsedVal - sup.stock;
    const cell = document.getElementById(`diff-${supplyId}`);
    cell.textContent = diff > 0 ? `+${diff}` : diff;
    cell.style.color = diff < 0 ? '#dc2626' : (diff > 0 ? '#16a34a' : '#1f2937');
    cell.style.fontWeight = diff !== 0 ? '700' : '400';
  }
}

function applyPhysicalCount() {
  let adjustedCount = 0;
  let newAlertsCount = 0;
  const now = new Date();
  const formattedDate = now.toLocaleDateString('es-CL') + ' ' + now.toTimeString().slice(0, 5);

  supplies.forEach(sup => {
    const inputEl = document.getElementById(`phys-input-${sup.id}`);
    if (inputEl && inputEl.value !== '') {
      const physicalQty = Math.max(0, Number(inputEl.value));
      if (physicalQty !== sup.stock) {
        const previousQty = sup.stock;
        const diffQty = physicalQty - previousQty;

        physicalCountHistory.unshift({
          id: Date.now() + sup.id,
          timestamp: formattedDate,
          supplyId: sup.id,
          supplyName: sup.name,
          unit: sup.unit,
          previousStock: previousQty,
          physicalStock: physicalQty,
          diff: diffQty
        });

        sup.stock = physicalQty;
        adjustedCount++;

        if (sup.stock <= sup.min) {
          stockAlerts.unshift({
            id: Date.now() + sup.id + 100,
            supplyName: `${sup.name} (Detectado en Conteo Físico)`,
            available: sup.stock,
            date: formattedDate,
            attended: false
          });
          newAlertsCount++;
        }
      }
    }
  });

  if (adjustedCount === 0) {
    showToast('No hay diferencias entre el stock físico y el del sistema');
    return;
  }

  refreshAllViews();

  if (newAlertsCount > 0) {
    showToast(`Stock cuadrado (${adjustedCount} ajustados), guardado en historial y ${newAlertsCount} alerta(s) enviada(s)`);
  } else {
    showToast(`Stock cuadrado y registrado en historial: ${adjustedCount} insumo(s) actualizado(s)`);
  }
}

function handleAddStock(e) {
  e.preventDefault();
  const id = Number(document.getElementById('supply-select').value);
  const purchaseQty = Number(document.getElementById('supply-qty').value);
  const sup = supplies.find(s => s.id === id);

  if (sup && purchaseQty > 0) {
    const addedPortions = purchaseQty * sup.portionsPerUnit;
    sup.stock += addedPortions;
    document.getElementById('supply-qty').value = '';
    refreshAllViews();
    showToast(`Ingresado: ${purchaseQty} ${sup.purchaseUnit} (+${addedPortions} ${sup.unit} de ${sup.name})`);
  }
}

function processManualAlert() {
  const flag = document.getElementById('alert-trigger-flag').value;
  if (flag === 'NO') {
    showToast('Opción en NO: no se generó alerta');
    return;
  }

  const supId = Number(document.getElementById('alert-supply-select').value);
  const sup = supplies.find(s => s.id === supId);
  if (sup) {
    const now = new Date();
    stockAlerts.unshift({
      id: Date.now(),
      supplyName: sup.name,
      available: sup.stock,
      date: now.toLocaleDateString('es-CL') + ' ' + now.toTimeString().slice(0, 5),
      attended: false
    });
    document.getElementById('alert-trigger-flag').value = 'NO';
    refreshAllViews();
    showToast(`Alerta de bajo stock enviada para ${sup.name}`);
  }
}

// ================= MÓDULO ADMINISTRADOR (CREAR Y MODIFICAR PRODUCTOS / RECETAS RF12) =================
function renderAdminMenu() {
  const tbody = document.getElementById('admin-menu-tbody');
  tbody.innerHTML = '';

  menuProducts.forEach(p => {
    const recText = p.recipe.map(r => `${r.name} (${r.qty})`).join(', ');
    tbody.innerHTML += `
      <tr class="${editingProductId === p.id ? 'row-low-stock' : ''}">
        <td><strong>${p.icon || '🍔'} ${p.name}</strong></td>
        <td>${p.category}</td>
        <td>${formatCLP(p.price)}</td>
        <td>${p.prepTime} min</td>
        <td>${recText}</td>
        <td>
          <button type="button" class="btn-secondary btn-sm" onclick="editMenuProduct(${p.id})">
            ✏️ Editar
          </button>
        </td>
      </tr>
    `;
  });

  const builderSelect = document.getElementById('recipe-supply-select');
  builderSelect.innerHTML = '';
  supplies.forEach(sup => {
    builderSelect.innerHTML += `<option value="${sup.id}">${sup.name} (${sup.unit} | Extra: +${formatCLP(sup.extraPrice)})</option>`;
  });

  renderRecipeBuilderList();
}

function editMenuProduct(productId) {
  const prod = menuProducts.find(p => p.id === productId);
  if (!prod) return;

  editingProductId = prod.id;

  document.getElementById('admin-form-title').textContent = `Editando Producto: ${prod.name}`;
  document.getElementById('prod-icon').value = prod.icon || '🍔';
  document.getElementById('prod-name').value = prod.name;
  document.getElementById('prod-category').value = prod.category;
  document.getElementById('prod-price').value = prod.price;
  document.getElementById('prod-time').value = prod.prepTime;

  recipeBuilderItems = prod.recipe.map(r => ({
    supplyId: r.supplyId,
    name: r.name,
    qty: r.qty
  }));

  document.getElementById('btn-save-product').textContent = 'Actualizar Producto y Receta';
  document.getElementById('btn-cancel-edit').classList.remove('app-hidden');

  renderAdminMenu();
  showToast(`Editando "${prod.name}". Modifica sus datos o receta y guarda.`);
}

function cancelEditProduct() {
  editingProductId = null;
  recipeBuilderItems = [];

  const form = document.getElementById('product-form');
  if (form) form.reset();

  document.getElementById('admin-form-title').textContent = 'Crear Producto y Receta con Insumos (RF12)';
  document.getElementById('btn-save-product').textContent = 'Guardar Producto en Menú';
  document.getElementById('btn-cancel-edit').classList.add('app-hidden');

  renderAdminMenu();
}

function addIngredientToBuilder() {
  const supId = Number(document.getElementById('recipe-supply-select').value);
  const qty = Number(document.getElementById('recipe-supply-qty').value);
  const sup = supplies.find(s => s.id === supId);

  if (!sup || qty <= 0) return;

  const existing = recipeBuilderItems.find(item => item.supplyId === supId);
  if (existing) {
    existing.qty += qty;
  } else {
    recipeBuilderItems.push({
      supplyId: sup.id,
      name: sup.name,
      qty
    });
  }

  document.getElementById('recipe-supply-qty').value = 1;
  renderRecipeBuilderList();
}

function removeIngredientFromBuilder(idx) {
  recipeBuilderItems.splice(idx, 1);
  renderRecipeBuilderList();
}

function renderRecipeBuilderList() {
  const list = document.getElementById('recipe-builder-list');
  if (recipeBuilderItems.length === 0) {
    list.innerHTML = '<li class="subtitle">Aún no agregas insumos a esta receta.</li>';
    return;
  }

  list.innerHTML = '';
  recipeBuilderItems.forEach((item, idx) => {
    list.innerHTML += `
      <li>
        <span><strong>${item.name}</strong> – Cantidad: ${item.qty}</span>
        <button type="button" class="remove-item-btn" onclick="removeIngredientFromBuilder(${idx})">✕</button>
      </li>
    `;
  });
}

function handleSaveProduct(e) {
  e.preventDefault();
  if (recipeBuilderItems.length === 0) {
    showToast('Debes agregar al menos un insumo del inventario a la receta');
    return;
  }

  const icon = document.getElementById('prod-icon').value;
  const name = document.getElementById('prod-name').value.trim();
  const category = document.getElementById('prod-category').value;
  const price = Number(document.getElementById('prod-price').value);
  const prepTime = Number(document.getElementById('prod-time').value);

  if (editingProductId !== null) {
    const prod = menuProducts.find(p => p.id === editingProductId);
    if (prod) {
      prod.icon = icon;
      prod.name = name;
      prod.category = category;
      prod.price = price;
      prod.prepTime = prepTime;
      prod.recipe = [...recipeBuilderItems];
    }
    cancelEditProduct();
    refreshAllViews();
    showToast(`Producto "${name}" actualizado correctamente`);
  } else {
    menuProducts.push({
      id: Date.now(),
      icon,
      name,
      category,
      price,
      prepTime,
      recipe: [...recipeBuilderItems]
    });

    recipeBuilderItems = [];
    e.target.reset();
    refreshAllViews();
    showToast('Producto y receta creados correctamente');
  }
}

function clearSalesDateFilter() {
  const fromEl = document.getElementById('report-date-from');
  const toEl = document.getElementById('report-date-to');
  if (fromEl) fromEl.value = '';
  if (toEl) toEl.value = '';
  renderReportsAndAlerts();
}

function renderReportsAndAlerts() {
  const alertsDiv = document.getElementById('admin-alerts-list');
  alertsDiv.innerHTML = '';
  if (stockAlerts.length === 0) {
    alertsDiv.innerHTML = '<p class="subtitle">No hay alertas registradas.</p>';
  } else {
    stockAlerts.forEach(al => {
      alertsDiv.innerHTML += `
        <div class="alert-item">
          <div>
            <strong>⚠️ Alerta de Stock: ${al.supplyName}</strong>
            <p class="subtitle">Saldo reportado: ${al.available} unidades | Fecha: ${al.date}</p>
          </div>
          ${
            !al.attended
              ? `<button class="btn-primary" onclick="attendAlert(${al.id})">Marcar Atendida</button>`
              : `<span class="badge-ok">Atendida</span>`
          }
        </div>
      `;
    });
  }

  const dateFromEl = document.getElementById('report-date-from');
  const dateToEl = document.getElementById('report-date-to');
  const summaryEl = document.getElementById('sales-period-summary');

  const dateFrom = dateFromEl ? dateFromEl.value : '';
  const dateTo = dateToEl ? dateToEl.value : '';

  const filteredOrders = orders.filter(ord => {
    const ordDate = getOrderISODate(ord);
    if (!ordDate) return true;
    if (dateFrom && ordDate < dateFrom) return false;
    if (dateTo && ordDate > dateTo) return false;
    return true;
  });

  if (summaryEl) {
    if (dateFrom || dateTo) {
      const fromText = dateFrom ? dateFrom.split('-').reverse().join('-') : 'Inicio';
      const toText = dateTo ? dateTo.split('-').reverse().join('-') : 'Hoy';
      summaryEl.textContent = `Período: ${fromText} al ${toText} (${filteredOrders.length} orden/es)`;
    } else {
      summaryEl.textContent = `Mostrando todas las ventas registradas (${filteredOrders.length} orden/es)`;
    }
  }

  const salesMap = {};
  filteredOrders.forEach(ord => {
    ord.items.forEach(item => {
      if (!salesMap[item.name]) salesMap[item.name] = { qty: 0, total: 0 };
      salesMap[item.name].qty += 1;
      salesMap[item.name].total += item.price;
    });
  });

  const salesTbody = document.getElementById('report-sales-tbody');
  salesTbody.innerHTML = '';
  const salesEntries = Object.entries(salesMap).sort((a, b) => b[1].qty - a[1].qty);

  if (salesEntries.length === 0) {
    salesTbody.innerHTML = `
      <tr>
        <td colspan="3" class="subtitle" style="text-align:center;">
          No se registran ventas en el período seleccionado.
        </td>
      </tr>
    `;
  } else {
    salesEntries.forEach(([prodName, data]) => {
      salesTbody.innerHTML += `
        <tr>
          <td><strong>${prodName}</strong></td>
          <td>${data.qty}</td>
          <td>${formatCLP(data.total)}</td>
        </tr>
      `;
    });
  }

  const modsMap = {};
  orders.forEach(ord => {
    ord.items.forEach(item => {
      if (item.modText && item.modText !== 'Estándar') {
        const key = `${item.name}|||${item.modText}`;
        if (!modsMap[key]) {
          modsMap[key] = { productName: item.name, modText: item.modText, count: 0 };
        }
        modsMap[key].count += 1;
      }
    });
  });

  const modsTbody = document.getElementById('report-mods-tbody');
  modsTbody.innerHTML = '';
  const modsEntries = Object.values(modsMap).sort((a, b) => b.count - a.count);

  if (modsEntries.length === 0) {
    modsTbody.innerHTML = `
      <tr>
        <td colspan="3" class="subtitle" style="text-align:center;">
          No se han registrado modificaciones especiales aún.
        </td>
      </tr>
    `;
  } else {
    modsEntries.forEach(entry => {
      modsTbody.innerHTML += `
        <tr>
          <td><strong>${entry.productName}</strong></td>
          <td>${entry.modText}</td>
          <td><strong>${entry.count}</strong></td>
        </tr>
      `;
    });
  }
}

function attendAlert(alertId) {
  const al = stockAlerts.find(a => a.id === alertId);
  if (al) {
    al.attended = true;
    renderReportsAndAlerts();
    showToast('Alerta marcada como atendida');
  }
}

// ================= MÓDULO ADMIN SISTEMA (CREAR, EDITAR, CONTRASEÑA Y ACTIVAR/DESACTIVAR USUARIOS) =================
function renderSysAdmin() {
  const usersTbody = document.getElementById('users-tbody');
  usersTbody.innerHTML = '';

  users.forEach(u => {
    const maskedPass = u.password ? '•'.repeat(u.password.length) : '••••';
    usersTbody.innerHTML += `
      <tr class="${editingUserId === u.id ? 'row-low-stock' : ''}">
        <td><strong>${u.name}</strong></td>
        <td>${u.role}</td>
        <td><span title="Clave asignada: ${u.password || '1234'}">${maskedPass}</span></td>
        <td><span class="${u.active ? 'badge-ok' : 'badge-out'}">${u.active ? 'Activo' : 'Inactivo'}</span></td>
        <td>
          <div style="display:flex; gap:6px; flex-wrap:wrap;">
            <button type="button" class="btn-secondary btn-sm" onclick="editUser(${u.id})">✏️ Editar</button>
            <button type="button" class="btn-secondary btn-sm" onclick="toggleUser(${u.id})">Cambiar Estado</button>
          </div>
        </td>
      </tr>
    `;
  });

  const backupTbody = document.getElementById('backup-orders-tbody');
  backupTbody.innerHTML = '';

  orders.forEach(o => {
    const detail = o.items.map(i => `${i.name} (${i.modText})`).join('; ');
    backupTbody.innerHTML += `
      <tr>
        <td><strong>${o.number}</strong></td>
        <td>${o.customer}</td>
        <td>${o.timestamp}</td>
        <td>${detail}</td>
        <td><strong>${formatCLP(o.total)}</strong></td>
      </tr>
    `;
  });
}

function editUser(userId) {
  const u = users.find(usr => usr.id === userId);
  if (!u) return;

  editingUserId = u.id;
  document.getElementById('sysadmin-user-form-title').textContent = `Editando Usuario: ${u.name}`;
  document.getElementById('new-user-name').value = u.name;
  document.getElementById('new-user-role').value = u.role;

  const passInput = document.getElementById('new-user-password');
  const passLabel = document.getElementById('new-user-password-label');
  passInput.value = '';
  passInput.required = false;
  passInput.placeholder = 'Dejar vacío para mantener';
  passLabel.textContent = 'Nueva Contraseña (opcional)';

  document.getElementById('btn-save-user').textContent = 'Guardar Cambios';
  document.getElementById('btn-cancel-user-edit').classList.remove('app-hidden');

  renderSysAdmin();
  showToast(`Editando usuario "${u.name}"`);
}

function cancelEditUser() {
  editingUserId = null;
  const form = document.getElementById('user-form');
  if (form) form.reset();

  const passInput = document.getElementById('new-user-password');
  const passLabel = document.getElementById('new-user-password-label');
  passInput.required = true;
  passInput.placeholder = 'Mín. 4 caracteres';
  passLabel.textContent = 'Contraseña / PIN *';

  document.getElementById('sysadmin-user-form-title').textContent = 'Gestión de Usuarios y Roles (RF13)';
  document.getElementById('btn-save-user').textContent = 'Crear Cuenta';
  document.getElementById('btn-cancel-user-edit').classList.add('app-hidden');

  renderSysAdmin();
}

function handleSaveUser(e) {
  e.preventDefault();
  const name = document.getElementById('new-user-name').value.trim();
  const role = document.getElementById('new-user-role').value;
  const password = document.getElementById('new-user-password').value.trim();

  if (!name) return;

  if (editingUserId !== null) {
    const u = users.find(usr => usr.id === editingUserId);
    if (u) {
      u.name = name;
      u.role = role;
      if (password) {
        u.password = password;
      }
    }
    cancelEditUser();
    renderSysAdmin();
    showToast(`Usuario "${name}" actualizado correctamente`);
  } else {
    if (!password) {
      showToast('Debes asignar una contraseña al nuevo usuario');
      return;
    }
    users.push({ id: Date.now(), name, role, password, active: true });
    e.target.reset();
    renderSysAdmin();
    showToast(`Usuario "${name}" creado con contraseña asignada`);
  }
}

function toggleUser(userId) {
  const u = users.find(usr => usr.id === userId);
  if (u) {
    u.active = !u.active;
    renderSysAdmin();
    showToast(`Estado de ${u.name}: ${u.active ? 'Activo' : 'Inactivo'}`);
  }
}