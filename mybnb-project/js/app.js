
document.getElementById('registerForm')?.addEventListener('submit', (e) => {
  e.preventDefault();
  
  const email = document.getElementById('regEmail').value;
  const password = document.getElementById('regPassword').value;
  const confirmPassword = document.getElementById('regConfirmPassword').value;


  if (password !== confirmPassword) {
    alert("Passwords don't match!");
    return;
  }

  localStorage.setItem('email', email);
  localStorage.setItem('password', password);
  

  window.location.href = "login.html";
});


document.getElementById('loginForm')?.addEventListener('submit', (e) => {
  e.preventDefault();
  
  const email = document.getElementById('loginEmail').value;
  const password = document.getElementById('loginPassword').value;
  const savedEmail = localStorage.getItem('email');
  const savedPassword = localStorage.getItem('password');

  if (email === savedEmail && password === savedPassword) {
    localStorage.setItem('loggedIn', 'true');
    window.location.href = "index.html";
  } else {
    alert("Wrong email or password!");
  }
});