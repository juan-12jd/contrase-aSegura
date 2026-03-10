// Selección de elementos
const togglePassword = document.getElementById('toggle-password');
const eyeIcon = document.getElementById('eye-icon');

togglePassword.addEventListener('click', function () {
    // Cambiamos el tipo de 'password' a 'text' y viceversa
    const type = input.getAttribute('type') === 'password' ? 'text' : 'password';
    input.setAttribute('type', type);
    
    // Cambiamos el icono según el estado
    if (type === 'password') {
        eyeIcon.innerText = 'visibility';
        eyeIcon.classList.remove('text-monster-blue');
        eyeIcon.classList.add('text-slate-400');
    } else {
        eyeIcon.innerText = 'visibility_off';
        eyeIcon.classList.remove('text-slate-400');
        eyeIcon.classList.add('text-monster-blue');
    }
});