// --- LOGIC GIAO DIỆN (CHUYỂN FORM) ---
function toggleForms() {
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    if (loginForm && registerForm) {
        loginForm.classList.toggle('hidden');
        registerForm.classList.toggle('hidden');
    }
}

// --- LOGIC XỬ LÝ DỮ LIỆU TÀI KHOẢN (GIẢ LẬP DATABASE BẰNG LOCALSTORAGE) ---
const getAccounts = () => JSON.parse(localStorage.getItem('users')) || [];
const saveAccounts = (accounts) => localStorage.setItem('users', JSON.stringify(accounts));

// --- XỬ LÝ ĐĂNG KÝ ---
const formRegister = document.getElementById('formRegister');
if (formRegister) {
    formRegister.addEventListener('submit', function(e) {
        e.preventDefault();
        const name = document.getElementById('regName').value.trim();
        const username = document.getElementById('regUsername').value.trim();
        const password = document.getElementById('regPassword').value;

        let accounts = getAccounts();
        
        // Kiểm tra xem username đã tồn tại chưa
        if (accounts.some(acc => acc.username === username)) {
            alert('Tài khoản này đã tồn tại trên hệ thống!');
            return;
        }

        // Lưu tài khoản mới
        accounts.push({ name, username, password });
        saveAccounts(accounts);
        
        console.log(`[LOG SYSTEM]: Đăng ký thành công tài khoản mới: ${username}`);
        alert('Đăng ký thành công! Bạn có thể đăng nhập ngay.');
        formRegister.reset();
        toggleForms(); // Quay lại form đăng nhập
    });
}

// --- XỬ LÝ ĐĂNG NHẬP ---
const formLogin = document.getElementById('formLogin');
if (formLogin) {
    formLogin.addEventListener('submit', function(e) {
        e.preventDefault();
        const username = document.getElementById('loginUsername').value.trim();
        const password = document.getElementById('loginPassword').value;

        let accounts = getAccounts();
        // Tìm kiếm user khớp username và password
        const user = accounts.find(acc => acc.username === username && acc.password === password);

        if (user) {
            console.log(`[LOG SYSTEM]: Người dùng ${username} đăng nhập thành công.`);
            // Lưu trạng thái phiên đăng nhập (Session) vào localStorage
            localStorage.setItem('currentUser', JSON.stringify(user));
            // Chuyển hướng sang trang bán hàng
            window.location.href = 'store.html';
        } else {
            console.warn(`[LOG SYSTEM]: Thử đăng nhập thất bại với tài khoản: ${username}`);
            alert('Sai tên đăng nhập hoặc mật khẩu!');
        }
    });
}

// --- KIỂM TRA ĐĂNG NHẬP TẠI TRANG BÁN HÀNG (ROUTE GUARD) ---
// Đoạn code này chạy khi trình duyệt load trang store.html
if (window.location.pathname.includes('store.html')) {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    
    if (!currentUser) {
        alert('Vui lòng đăng nhập để truy cập trang bán hàng!');
        window.location.href = 'index.html';
    } else {
        // Hiển thị tên user lên giao diện
        document.getElementById('welcomeUser').innerText = `Xin chào, ${currentUser.name}!`;
    }
}

// --- ĐĂNG XUẤT ---
function logout() {
    console.log(`[LOG SYSTEM]: Người dùng đã đăng xuất.`);
    localStorage.removeItem('currentUser');
    window.location.href = 'index.html';
}

// --- LOGIC PHỤ: MUA HÀNG ---
function addToCart(productName) {
    alert(`Đã thêm thành công "${productName}" vào giỏ hàng của bạn!`);
}
