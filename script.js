
function getLoggedInUser() {
  try { 
    return JSON.parse(localStorage.getItem("loggedInUser")) || null; 
  } catch { 
    return null; 
  }
}


function saveUser(userObj) {
  localStorage.setItem("loggedInUser", JSON.stringify(userObj));
}


function logout() {
  localStorage.removeItem("loggedInUser");
  window.location.href = "home.html";
}


function requireAuth() {
  const user = JSON.parse(localStorage.getItem("loggedInUser"));
  if (!user) {
    window.location.href = "login.html";
  }
  return user;
}


function requireLogin() {
  const user = getLoggedInUser();
  if (!user) {
    window.location.href = "login.html";
    return false;
  }
  return true;
}


function ok() {
  window.location.href = "home.html";
}


function updateAuthArea() {
  const user = getLoggedInUser();
  const authArea = document.getElementById("authArea");
  
  if (authArea) {
    if (user) {
     
      authArea.innerHTML = `
        <span class="user-name">Welcome, ${user.fullName || user.email}!</span>
        <a href="orders.html" class="auth-btn outline">My Orders</a>
        <a href="javascript:logout()" class="auth-btn filled">Logout</a>
      `;
    } else {
      
      authArea.innerHTML = `
        <a href="login.html" class="auth-btn outline">Login</a>
        <a href="register.html" class="auth-btn filled">Register</a>
      `;
    }
  }
}


function buyProduct(name, cat, price, rawPrice, imgSrc) {
  const user = JSON.parse(localStorage.getItem("loggedInUser"));
  if (!user) {
   
    sessionStorage.setItem("ww_checkout_product", JSON.stringify({ name, cat, price, rawPrice, img: imgSrc }));
    window.location.href = "login.html";
    return;
  }
  sessionStorage.setItem("ww_checkout_product", JSON.stringify({ name, cat, price, rawPrice, img: imgSrc }));
  window.location.href = "checkout.html";
}


function checkStrength(password) {
  const fill = document.getElementById("strengthFill");
  const label = document.getElementById("strengthLabel");

  if (!fill || !label) return;

  let strength = 0;

  if (password.length >= 6) strength++;
  if (/[A-Z]/.test(password)) strength++;
  if (/[0-9]/.test(password)) strength++;
  if (/[^A-Za-z0-9]/.test(password)) strength++;

  switch (strength) {
    case 0:
      fill.style.width = "0%";
      fill.style.background = "transparent";
      label.textContent = "";
      label.style.color = "rgba(255,255,255,.6)";
      break;

    case 1:
      fill.style.width = "25%";
      fill.style.background = "#ff4d4d";
      label.textContent = "Weak";
      label.style.color = "#ff4d4d";
      break;

    case 2:
      fill.style.width = "50%";
      fill.style.background = "#ffa500";
      label.textContent = "Fair";
      label.style.color = "#ffa500";
      break;

    case 3:
      fill.style.width = "75%";
      fill.style.background = "#4caf50";
      label.textContent = "Good";
      label.style.color = "#4caf50";
      break;

    case 4:
      fill.style.width = "100%";
      fill.style.background = "#00e676";
      label.textContent = "Strong";
      label.style.color = "#00e676";
      break;
  }
}