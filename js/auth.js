/**
 * Simple demo authentication - pre-filled login, session check
 */
(function() {
  const AUTH_KEY = 'sma_demo_auth';
  const DEMO_USER = { email: 'demo@example.com', name: 'Demo User' };

  function isAuthenticated() {
    return sessionStorage.getItem(AUTH_KEY) === 'true';
  }

  function login() {
    sessionStorage.setItem(AUTH_KEY, 'true');
    sessionStorage.setItem('sma_demo_user', JSON.stringify(DEMO_USER));
    window.location.href = 'app.html';
  }

  function logout() {
    sessionStorage.removeItem(AUTH_KEY);
    sessionStorage.removeItem('sma_demo_user');
    window.location.href = 'index.html';
  }

  function requireAuth() {
    if (!isAuthenticated()) {
      window.location.href = 'index.html';
      return false;
    }
    return true;
  }

  // Login form (index.html)
  const form = document.getElementById('loginForm');
  if (form) {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      login();
    });
  }

  // Redirect from index if already logged in
  if (document.querySelector('.login-page') && isAuthenticated()) {
    window.location.href = 'app.html';
  }
})();
