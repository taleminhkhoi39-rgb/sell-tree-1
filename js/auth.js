// ================= CẤU HÌNH =================
// Tất cả các trang nằm cùng thư mục /pages/ nên dùng đường dẫn tương đối.
// Nếu file trang chủ của bạn tên khác, chỉ cần đổi ở đây.
const HOME_PAGE = "home.html";
const LOGIN_PAGE = "login1.html";

// ================= HÀM DÙNG CHUNG =================
function getUsers() {
  try {
    return JSON.parse(localStorage.getItem("users")) || [];
  } catch (err) {
    return []; // dữ liệu hỏng thì coi như chưa có user
  }
}

function getCurrentUser() {
  try {
    return JSON.parse(localStorage.getItem("currentUser")) || null;
  } catch (err) {
    return null;
  }
}

function logout() {
  localStorage.removeItem("currentUser");
  location.href = LOGIN_PAGE;
}

// Trang nào cần đăng nhập thì gọi hàm này đầu tiên
function requireLogin() {
  const user = getCurrentUser();
  if (!user) {
    location.href = LOGIN_PAGE;
  }
  return user;
}

function showMessage(text, type) {
  const box = document.getElementById("msg");
  if (!box) return;
  box.textContent = text;
  box.className = "msg " + type; // msg error | msg success
}

// ================= TRANG ĐĂNG KÝ =================
const registerForm = document.getElementById("register-form");
if (registerForm) {
  registerForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("username").value.trim();
    const email = document.getElementById("email").value.trim().toLowerCase();
    const password = document.getElementById("password").value;
    const confirm = document.getElementById("confirm").value;

    if (!name || !email || !password) {
      return showMessage("Vui lòng nhập đầy đủ thông tin", "error");
    }
    if (password.length < 6) {
      return showMessage("Mật khẩu tối thiểu 6 ký tự", "error");
    }
    if (password !== confirm) {
      return showMessage("Mật khẩu nhập lại không khớp", "error");
    }

    const users = getUsers();
    if (users.find((u) => u.email === email)) {
      return showMessage("Email này đã được đăng ký", "error");
    }
    // Đăng nhập bằng username nên username cũng không được trùng
    if (users.find((u) => u.name.trim().toLowerCase() === name.toLowerCase())) {
      return showMessage("Tên người dùng đã tồn tại", "error");
    }

    // Thực tế KHÔNG lưu mật khẩu thô như vậy, phải mã hoá (hash) ở server
    users.push({
      id: Date.now(),
      name: name,
      email: email,
      password: password,
    });
    localStorage.setItem("users", JSON.stringify(users));

    // Nhớ username vừa đăng ký để trang login tự điền sẵn
    sessionStorage.setItem("justRegistered", name);

    showMessage(
      "Đăng ký thành công! Đang chuyển sang trang đăng nhập...",
      "success",
    );
    setTimeout(function () {
      location.href = "login1.html";
    }, 1000);
  });
}

// ================= TRANG ĐĂNG NHẬP =================
const loginForm = document.getElementById("login-form");
if (loginForm) {
  // Đã đăng nhập rồi thì vào thẳng trang chủ
  if (getCurrentUser()) {
    location.href = HOME_PAGE;
  }

  // Vừa đăng ký xong: điền sẵn username và báo thành công
  const justRegistered = sessionStorage.getItem("justRegistered");
  if (justRegistered) {
    document.getElementById("username").value = justRegistered;
    showMessage(
      "Đăng ký thành công! Hãy nhập mật khẩu để đăng nhập.",
      "success",
    );
    sessionStorage.removeItem("justRegistered");
    document.getElementById("password").focus();
  }

  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const username = document
      .getElementById("username")
      .value.trim()
      .toLowerCase();
    const password = document.getElementById("password").value;

    const user = getUsers().find(
      (u) =>
        u.name.trim().toLowerCase() === username && u.password === password,
    );
    if (!user) {
      return showMessage("Tên người dùng hoặc mật khẩu không đúng", "error");
    }

    // Lưu phiên đăng nhập (không lưu mật khẩu)
    const session = { id: user.id, name: user.name, email: user.email };
    localStorage.setItem("currentUser", JSON.stringify(session));
    location.href = HOME_PAGE;
  });
}

// ================= HEADER TRANG CHỦ =================
// Nếu trang có <div id="auth-box">: hiện "Hi, tên" + Logout khi đã đăng nhập
const authBox = document.getElementById("auth-box");
if (authBox) {
  const current = getCurrentUser();
  if (current) {
    authBox.textContent = "";

    const hello = document.createElement("span");
    hello.textContent = "Hi, " + current.name;

    const out = document.createElement("a");
    out.href = "#";
    out.textContent = "Logout";
    out.addEventListener("click", function (e) {
      e.preventDefault();
      logout();
    });

    authBox.appendChild(hello);
    authBox.appendChild(out);
  }
}
