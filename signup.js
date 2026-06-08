 const form = document.querySelector('.signup-form');
    const message = document.querySelector('.message');

    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const password = document.getElementById('password').value.trim();

      // Validation
      if (name.length < 3) {
        message.textContent = "نام باید حداقل ۳ حرف باشد.";
        message.style.color = "red";
        return;
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        message.textContent = "ایمیل معتبر نیست.";
        message.style.color = "red";
        return;
      }

      if (password.length < 6) {
        message.textContent = "رمز عبور باید حداقل ۶ کاراکتر باشد.";
        message.style.color = "red";
        return;
      }

      message.textContent = "ثبت‌نام با موفقیت انجام شد!";
      message.style.color = "green";
    });