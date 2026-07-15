// Updates the nav bar based on login state and cart count. Runs on every page.
document.addEventListener('DOMContentLoaded', () => {
  const authLink = document.getElementById('nav-auth-link');
  const greeting = document.getElementById('nav-greeting');
  const user = getUser();

  if (user) {
    if (greeting) {
      greeting.textContent = `Hi, ${user.name}`;
      greeting.style.display = 'inline';
    }
    if (authLink) {
      authLink.textContent = 'Logout';
      authLink.href = '#';
      authLink.onclick = (e) => {
        e.preventDefault();
        logout();
      };
    }
  } else {
    if (greeting) greeting.style.display = 'none';
    if (authLink) {
      authLink.textContent = 'Login';
      authLink.href = 'login.html';
    }
  }

  updateCartBadge();
});
