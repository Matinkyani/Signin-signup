const form = document.querySelector('.login-form');
    const message = document.querySelector('.message');

    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      const username = document.getElementById('username').value.trim();
      const email = document.getElementById('email').value.trim();

      message.textContent = "در حال بررسی اطلاعات...";
      message.style.color = "#555";

      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/users");
        const users = await res.json();

        const matchedUser = users.find(u => u.username === username && u.email === email);

        if (matchedUser) {
          message.style.color = "green";
          message.textContent = `خوش آمدید ${matchedUser.name}!`;
        } else {
          message.style.color = "red";
          message.textContent = "نام کاربری یا ایمیل اشتباه است.";
        }

      } catch (error) {
        message.style.color = "orange";
        message.textContent = "خطا در ارتباط با سرور!";
      }
    });