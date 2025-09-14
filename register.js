

document.getElementById("registerForm").addEventListener("submit", function(e) {
    e.preventDefault();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value.trim();
    let confirmPassword = document.getElementById("confirmPassword").value.trim();
    let emailcheck = localStorage.getItem("email");
    if (email === emailcheck) {
        alert("Email đã được đăng ký, vui lòng sử dụng email khác!");
        return;
    }
    else {

    if (email && password && confirmPassword) {
        localStorage.setItem("email", email);
        localStorage.setItem("password", password);
        if (password !== confirmPassword) {
            alert("Mật khẩu xác nhận không khớp!");
            return;
        }
        else {
        alert("Đăng ký thành công! Mời bạn đăng nhập.");
        window.location.href = "login.html";
        }
    } else {
        alert("Vui lòng nhập đầy đủ thông tin!");
    }
}
});