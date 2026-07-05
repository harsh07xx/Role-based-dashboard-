// user.js — renders user panel data: orders and settings

const UserModule = (function () {

  const statusClassMap = {
    Delivered: 'status-active',
    Pending: 'status-pending',
    Cancelled: 'status-inactive'
  };

  function renderOrders() {
    const ordersList = document.getElementById('orders-list');
    ordersList.innerHTML = APP_DATA.orders.map(order => `
      <div class="order-card">
        <div class="order-header">
          <span class="order-id">${order.id}</span>
          <span class="order-date">${order.date}</span>
        </div>
        <div class="order-items">${order.items}</div>
        <div class="order-price">${order.price}</div>
        <span class="status-badge order-status ${statusClassMap[order.status] || 'status-pending'}">${order.status}</span>
      </div>
    `).join('');
  }

  function populateSettingsForm() {
    const user = Auth.getCurrentUser();
    if (!user) return;
    const nameInput = document.getElementById('settings-name');
    const emailInput = document.getElementById('settings-email');
    if (nameInput) nameInput.value = user.name;
    if (emailInput) emailInput.value = user.email;
  }

  function initSettingsForm() {
    const form = document.getElementById('settings-form');
    if (!form) return;
    const saveMsg = document.getElementById('settings-save-msg');

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      saveMsg.textContent = 'Preferences saved (session only — no backend connected).';
      setTimeout(() => { saveMsg.textContent = ''; }, 3000);
    });
  }

  function populate() {
    renderOrders();
    populateSettingsForm();
    initSettingsForm();
  }

  return { populate };
})();
