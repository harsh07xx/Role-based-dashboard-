// auth.js — login / logout / session handling

const Auth = (function () {
  let currentUser = null;

  function getCurrentUser() {
    return currentUser;
  }

  function init() {
    const loginForm = document.getElementById('login-form');
    const logoutBtn = document.getElementById('logout-btn');

    loginForm.addEventListener('submit', handleLogin);
    logoutBtn.addEventListener('click', handleLogout);
  }

  function handleLogin(e) {
    e.preventDefault();

    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const errorMsg = document.getElementById('error-msg');

    const em = emailInput.value.trim();
    const pw = passwordInput.value;

    const match = APP_DATA.accounts.find(acc => acc.email === em && acc.pass === pw);

    if (!match) {
      errorMsg.textContent = 'Incorrect email or password.';
      return;
    }

    errorMsg.textContent = '';
    currentUser = match;

    document.getElementById('welcome-name').textContent = match.name;
    document.getElementById('user-email').textContent = match.email;
    document.getElementById('user-avatar').textContent = match.name.charAt(0).toUpperCase();
    document.getElementById('role-badge').textContent = match.role;

    document.getElementById('view-login').classList.add('hidden');
    document.getElementById('app-shell').classList.remove('hidden');
    document.body.classList.add('app-mode');

    const adminPanel = document.getElementById('admin-panel');
    const userPanel = document.getElementById('user-panel');

    if (match.role === 'Admin') {
      adminPanel.classList.remove('hidden');
      userPanel.classList.add('hidden');
      AdminModule.populate();
    } else {
      userPanel.classList.remove('hidden');
      adminPanel.classList.add('hidden');
      UserModule.populate();
    }
  }

  function handleLogout() {
    document.getElementById('app-shell').classList.add('hidden');
    document.getElementById('view-login').classList.remove('hidden');
    document.body.classList.remove('app-mode');
    document.getElementById('email').value = '';
    document.getElementById('password').value = '';
    document.getElementById('error-msg').textContent = '';
    document.getElementById('email').focus();
    currentUser = null;
  }

  return { init, getCurrentUser };
})();
