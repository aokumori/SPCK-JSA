document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value.trim();

    let savedUser = localStorage.getItem("email");
    let savedPass = localStorage.getItem("password");

    if (email === savedUser && password === savedPass) {
        alert("Đăng nhập thành công!");
        window.location.href = "home.html"; // chuyển sang trang chủ
    } else {
        alert("Sai tài khoản hoặc mật khẩu!");
    }
});