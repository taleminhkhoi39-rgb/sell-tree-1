// ================= CẤU HÌNH =================
// Tất cả các trang nằm cùng thư mục /pages/ nên dùng đường dẫn tương đối.
// Nếu file trang chủ của bạn tên khác, chỉ cần đổi ở đây.
const IN_PAGES = location.pathname.includes("/pages/");
const ROOT = IN_PAGES ? "../" : "./";
const HOME_PAGE = ROOT + "index.html";
const LOGIN_PAGE = ROOT + "pages/login1.html";

// ================= HÀM DÙNG CHUNG =================
function getUsers() {
  try {
    //getUsers() đọc danh sách user từ localStorage (khóa "users"
    return JSON.parse(localStorage.getItem("users")) || [];
  } catch (err) {
    return []; // dữ liệu hỏng thì coi như chưa có user
  }
}

function getCurrentUser() {
  try {
    //hoạt động tương tự nhưng đọc khóa "currentUser", tức người đang đăng nhập. Không có thì trả về null.
    return JSON.parse(localStorage.getItem("currentUser")) || null;
  } catch (err) {
    return null;
  }
}

function logout() {
  // Xoá phiên đăng nhập và quay về trang login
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
  //hiển thị thông báo vào phần tử <div id="msg">
  const box = document.getElementById("msg");
  if (!box) return;
  box.textContent = text;
  box.className = "msg " + type; // msg error | msg success
}

// ================= TRANG ĐĂNG KÝ =================
const registerForm = document.getElementById("register-form");
if (registerForm) {
  // Nếu có form đăng ký thì xử lý submit
  registerForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("username").value.trim();
    const email = document.getElementById("email").value.trim().toLowerCase();
    const password = document.getElementById("password").value;
    const confirm = document.getElementById("confirm").value;

    if (!name || !email || !password) {
      // Nếu thiếu thông tin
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
      // Nếu email đã tồn tại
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
    localStorage.setItem("users", JSON.stringify(users)); // Lưu danh sách user vào localStorage

    // Nhớ username vừa đăng ký để trang login tự điền sẵn
    sessionStorage.setItem("justRegistered", name);

    showMessage(
      "Đăng ký thành công! Đang chuyển sang trang đăng nhập...",
      "success",
    );
    setTimeout(function () {
      // Chuyển sang trang login sau 1 giây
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
    // Nếu có username vừa đăng ký thì điền sẵn vào ô username
    document.getElementById("username").value = justRegistered;
    showMessage(
      "Đăng ký thành công! Hãy nhập mật khẩu để đăng nhập.",
      "success",
    );
    sessionStorage.removeItem("justRegistered"); // Xoá đi để lần sau vào trang login không còn thông báo nữa
    document.getElementById("password").focus(); // Chuyển con trỏ vào ô password
  }

  loginForm.addEventListener("submit", function (e) {
    // Xử lý submit form đăng nhập
    e.preventDefault();

    const username = document
      .getElementById("username")
      .value.trim() //bỏ khoảng trắng
      .toLowerCase(); // chuyển thành chữ thường
    const password = document.getElementById("password").value; // Lấy mật khẩu thô (không mã hoá)

    const user = getUsers().find(
      // Tìm user trong danh sách user
      (u) =>
        u.name.trim().toLowerCase() === username && u.password === password, // So sánh username và password
    );
    if (!user) {
      // Nếu không tìm thấy user thì báo lỗi
      return showMessage("Tên người dùng hoặc mật khẩu không đúng", "error");
    }

    // Lưu phiên đăng nhập (không lưu mật khẩu)
    const session = { id: user.id, name: user.name, email: user.email }; // Lưu phiên đăng nhập (không lưu mật khẩu)
    localStorage.setItem("currentUser", JSON.stringify(session));
    location.href = HOME_PAGE; // thay cho "HOME_PAGE" (chuỗi)
  });
}

// ================= HEADER TRANG CHỦ =================
// Nếu trang có <div id="auth-box">: hiện "Hi, tên" + Logout khi đã đăng nhập
const authBox = document.getElementById("auth-box");
if (authBox) {
  // Nếu có div auth-box thì xử lý
  const current = getCurrentUser();
  if (current) {
    authBox.textContent = "";

    const hello = document.createElement("span"); // tạo thẻ <span> để hiển thị "Hi, tên"
    hello.textContent = "Hi, " + current.name;

    const out = document.createElement("a"); // tạo thẻ <a> để hiển thị "Logout"
    out.href = "#";
    out.textContent = "Logout"; // Khi click vào "Logout" thì gọi hàm logout()
    out.addEventListener("click", function (e) {
      // Xử lý click vào "Logout"
      e.preventDefault(); // Ngăn chặn hành vi mặc định của thẻ <a> (chuyển trang)
      logout(); // Gọi hàm logout() để xoá phiên đăng nhập và quay về trang login
    });

    authBox.appendChild(hello); // Thêm thẻ <span> vào div auth-box
    authBox.appendChild(out); // Thêm thẻ <a> vào div auth-box
  }
}
