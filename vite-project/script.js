function togglePassword(fieldId, icon) {
    const field = document.getElementById(fieldId);
    const isPassword = field.type === 'password';

    field.type = isPassword ? 'text' : 'password';
    icon.textContent = isPassword ? '🙈' : '👁️';
}

document.getElementById('registerForm').addEventListener('submit', function(e) {
    e.preventDefault();

const username = document.getElementById('username').value;
const email = document.getElementById('registerEmail').value;
const password = document.getElementById('registerPassword').value;
const confirmPassword = document.getElementById('confirmPassword').value;
const errorDiv = document.getElementById('registerError');

    // Очищаем предыдущие ошибки
    errorDiv.textContent = '';

 // Валидация
  if (password !== confirmPassword) {
      errorDiv.textContent = 'Пароли не совпадают';
      return;
  }

 if (password.length < 6) {
     errorDiv.textContent = 'Пароль должен содержать минимум 6 символов';
     return;
 }

 // Проверяем, существует ли пользователь с таким email
 const users = JSON.parse(localStorage.getItem('users') || '[]');
 if (users.find(u => u.email === email)) {
     errorDiv.textContent = 'Пользователь с таким email уже существует';
     return;
 }

  // Сохраняем нового пользователя
  users.push({ username, email, password });
  localStorage.setItem('users', JSON.stringify(users));

 alert('Регистрация прошла успешно! Теперь вы можете войти.');
 window.location.href = 'login.html';
 });