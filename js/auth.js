// AURA Authentication Simulator

const DEFAULT_USERS = [
  { email: "user@aurafashion.com", password: "password123", name: "Alexander Sterling", phone: "+1 (555) 019-2831" }
];

let currentUser = JSON.parse(localStorage.getItem("aura_user")) || null;

function getLoggedUser() {
  return currentUser;
}

function handleLogin(email, password) {
  const user = DEFAULT_USERS.find(u => u.email === email && u.password === password) || 
               JSON.parse(localStorage.getItem(`aura_user_${email}`));
               
  if (user && user.password === password) {
    currentUser = {
      email: user.email,
      name: user.name,
      phone: user.phone || "+1 (555) 000-0000",
      address: user.address || "1042 Fifth Avenue, New York, NY 10028",
      rewards: user.rewards || 250
    };
    localStorage.setItem("aura_user", JSON.stringify(currentUser));
    showToast(`Welcome back, ${currentUser.name}!`);
    setTimeout(() => {
      window.location.href = "./profile.html";
    }, 1200);
    return true;
  } else {
    showToast("Invalid credentials", "error");
    return false;
  }
}

function handleSignup(name, email, password, phone) {
  // Validate email availability
  const existingUser = DEFAULT_USERS.find(u => u.email === email) || 
                       localStorage.getItem(`aura_user_${email}`);
  if (existingUser) {
    showToast("Account already exists with this email", "error");
    return false;
  }
  
  // Register user info in storage temporarily
  const newUser = { name, email, password, phone, address: "1042 Fifth Avenue, New York, NY 10028", rewards: 100 };
  localStorage.setItem(`aura_user_pending_${email}`, JSON.stringify(newUser));
  
  // Trigger OTP view simulation
  return { pendingEmail: email };
}

function verifyOTP(email, otp) {
  const pendingUser = JSON.parse(localStorage.getItem(`aura_user_pending_${email}`));
  if (!pendingUser) {
    showToast("Session expired", "error");
    return false;
  }
  
  if (otp === "1234") { // Mock passkey
    // Save to user registry
    localStorage.setItem(`aura_user_${email}`, JSON.stringify(pendingUser));
    localStorage.removeItem(`aura_user_pending_${email}`);
    
    // Log user in
    currentUser = {
      email: pendingUser.email,
      name: pendingUser.name,
      phone: pendingUser.phone,
      address: pendingUser.address,
      rewards: pendingUser.rewards
    };
    localStorage.setItem("aura_user", JSON.stringify(currentUser));
    
    showToast("Account successfully verified!");
    setTimeout(() => {
      window.location.href = "./profile.html";
    }, 1200);
    return true;
  } else {
    showToast("Incorrect OTP code. Try 1234.", "error");
    return false;
  }
}

function handleForgotPassword(email) {
  showToast("OTP code sent to your email!");
  return { pendingEmail: email };
}

function handleLogout() {
  currentUser = null;
  localStorage.removeItem("aura_user");
  showToast("Logged out successfully");
  setTimeout(() => {
    window.location.href = "./index.html";
  }, 1000);
}

// Check logged in user status in navbar settings
document.addEventListener("DOMContentLoaded", () => {
  const profileLinks = document.querySelectorAll(".profile-nav-link");
  profileLinks.forEach(link => {
    link.addEventListener("click", (e) => {
      if (!currentUser) {
        e.preventDefault();
        showToast("Please login to view your profile", "warning");
        setTimeout(() => {
          window.location.href = "./login.html";
        }, 1000);
      }
    });
  });
});
