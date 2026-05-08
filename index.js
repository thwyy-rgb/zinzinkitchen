const login = () => {
  const form = document.querySelector("#loginForm");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

   
    localStorage.removeItem("currentUser");
    localStorage.removeItem("isLoggedIn");

    const userName = document.querySelector("#loginUser").value.trim();
    const password = document.querySelector("#loginPass").value.trim();

    const local = localStorage.getItem("account");
    const data = local ? JSON.parse(local) : [];
    const user = data.find((item) => item.username === userName);

    if (!user) {
      alert("Không tồn tại tài khoản!");
    } else if (user.pw !== password) {
      alert("Sai mật khẩu!");
    } else {
      alert("Đăng nhập thành công!");
      
      
      localStorage.setItem("currentUser", userName);
      localStorage.setItem("isLoggedIn", "true");

      window.location.href = "main.html";
    }
  });
};
login();