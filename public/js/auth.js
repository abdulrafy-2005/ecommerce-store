const alertBoxAuth = document.getElementById('alert-box');

function getRedirectTarget() {
  const params = new URLSearchParams(window.location.search);
  return params.get('redirect') || 'index.html';
}

function saveSession(data) {
  localStorage.setItem('token', data.token);
  localStorage.setItem('user', JSON.stringify({ _id: data._id, name: data.name, email: data.email }));
}

const loginForm = document.getElementById('login-form');
if (loginForm) {
  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    alertBoxAuth.innerHTML = '';
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;

    try {
      const data = await apiFetch('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      });
      saveSession(data);
      window.location.href = getRedirectTarget();
    } catch (err) {
      alertBoxAuth.innerHTML = `<div class="alert error">${err.message}</div>`;
    }
  });
}

const registerForm = document.getElementById('register-form');
if (registerForm) {
  registerForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    alertBoxAuth.innerHTML = '';
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;

    try {
      const data = await apiFetch('/auth/register', {
        method: 'POST',
        body: JSON.stringify({ name, email, password }),
      });
      saveSession(data);
      window.location.href = getRedirectTarget();
    } catch (err) {
      alertBoxAuth.innerHTML = `<div class="alert error">${err.message}</div>`;
    }
  });
}
