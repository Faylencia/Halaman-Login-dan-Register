const wrapper = document.querySelector('.wrapper');
const registerLink = document.querySelector('.register-link');
const loginLink = document.querySelector('.login-link');

// Pastikan registerLink ada sebelum diklik
if (registerLink) {
    registerLink.addEventListener("click", () => {
        wrapper.classList.add("active");
    });
}

// Pastikan loginLink ada sebelum diklik
if (loginLink) {
    loginLink.addEventListener("click", () => {
        wrapper.classList.remove("active");
    });
}