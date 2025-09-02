const togglePasswurd = document.querySelector('#togglePassword');
const passwordInput = document.getElementById('password');

togglePasswurd.addEventListener('click', () => {
    const ispassword = passwordInput.type === 'password';
    passwordInput.type = ispassword ? 'text' : 'password';

    togglePasswurd.classList.toggle("bx-lock-alt", !ispassword);
    togglePasswurd.classList.toggle("bx-lock-open-alt", ispassword);
});