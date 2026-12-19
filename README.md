<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, minimum-scale=1.0, maximum-scale=1.0, user-scalable=no">
  <title>Chấm Công Hành Chính DJ&M</title>
  <style>
    :root {
      --primary: #2563eb; --primary-dark: #1d4ed8; --primary-light: #eff6ff;
      --bg: #f1f5f9; --card: #ffffff; --text: #0f172a; --muted: #64748b;
      --border: #cbd5e1; --danger: #ef4444; --success: #10b981;
    }
    *, *::before, *::after {
      box-sizing: border-box; margin: 0; padding: 0;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      -webkit-tap-highlight-color: transparent;
    }
    html, body {
      width: 100%; max-width: 100vw; overflow-x: hidden;
      background: var(--bg); color: var(--text);
      touch-action: pan-x pan-y; overscroll-behavior-y: contain;
    }
    @keyframes fadeUp { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: translateY(0); } }
    .anim-up { animation: fadeUp 0.28s ease forwards; }

    button {
      cursor: pointer; border: none; border-radius: 10px; min-height: 42px;
      padding: 8px 14px; font-weight: 600; font-size: 14px;
      display: inline-flex; align-items: center; justify-content: center; gap: 6px;
      transition: transform 0.12s; touch-action: manipulation;
    }
    button:active { transform: scale(0.97); }
    .btn-primary { background: var(--primary); color: #fff; width: 100%; }
    .btn-success { background: var(--success); color: #fff; }
    .btn-outline { background: #fff; color: var(--text); border: 1.5px solid var(--border); }
    .btn-sm { min-height: 34px; padding: 5px 10px; font-size: 12px; border-radius: 8px; }
    .btn-danger { background: #fee2e2; color: var(--danger); min-height: 32px; padding: 4px 10px; font-size: 12px; border-radius: 8px; }

    label { display: block; font-size: 12px; font-weight: 600; margin-bottom: 4px; color: #334155; }
    input, select {
      display: block; width: 100%; max-width: 100%; min-width: 0;
      min-height: 42px; padding: 8px 12px; border: 1.5px solid var(--border);
      border-radius: 10px; font-size: 16px; background: #fff; color: var(--text);
    }
    input:focus, select:focus { outline: none; border-color: var(--primary); }

    /* Màn hình Đăng nhập / Đăng ký */
    #auth-screen {
      min-height: 100vh; display: flex; align-items: center; justify-content: center;
      padding: 16px; background: linear-gradient(150deg, #dbeafe 0%, #f1f5f9 65%);
    }
    .auth-card {
      background: var(--card); padding: 26px 20px; border-radius: 18px;
      width: 100%; max-width: 390px; box-shadow: 0 10px 25px rgba(15,23,42,0.08);
    }
    .auth-tabs { display: flex; background: #f1f5f9; padding: 4px; border-radius: 10px; margin-bottom: 18px; }
    .auth-tab { flex: 1; background: transparent; color: var(--muted); min-height: 38px; border-radius: 8px; font-size: 14px; }
    .auth-tab.active { background: #fff; color: var(--primary); box-shadow: 0 2px 6px rgba(0,0,0,0.06); }

    /* Header & Thanh trạng thái */
       /* Header & Thanh trạng thái (Khóa chặt chiều ngang 100% màn hình) */
    #app-screen {
      display: none;
      width: 100%;
      max-width: 100vw;
      overflow-x: hidden;
      margin: 0 auto;
      padding-bottom: 30px;
    }
    header {
      position: sticky; top: 0; z-index: 50; width: 100%;
      background: rgba(255,255,255,0.96); backdrop-filter: blur(8px);
      padding: 10px 14px; border-bottom: 1px solid var(--border);
      display: flex; justify-content: space-between; align-items: flex-start; gap: 8px;
    }
    .badge { padding: 3px 8px; border-radius: 12px; font-size: 11px; font-weight: 700; background: #dcfce7; color: #166534; }
    .sync-dot { font-size: 11px; color: var(--success); font-weight: 600; margin-top: 3px; }

    
        .container {
      width: 100%;
      max-width: 100%;
      padding: 8px 0;
    }
    .box {
      width: 100%;
      max-width: 100%;
      background: var(--card);
      padding: 12px 10px;
      border-radius: 0;
      border-top: 1px solid var(--border);
      border-bottom: 1px solid var(--border);
      border-left: none;
      border-right: none;
      margin-bottom: 10px;
    }



    /* Thẻ nhân viên & Thẻ tài khoản Admin */
    .emp-card {
      border: 1px solid var(--border); border-radius: 12px; padding: 12px;
      background: #fff; display: flex; flex-wrap: wrap; align-items: center;
      justify-content: space-between; gap: 10px; margin-bottom: 8px;
    }
    .inp-name { font-size: 15px; font-weight: 700; border: none; border-bottom: 1.5px dashed #94a3b8; border-radius: 0; padding: 4px 0; min-height: 34px; width: 100%; }
    .card-actions { display: flex; align-items: center; justify-content: space-between; width: 100%; gap: 8px; padding-top: 6px; border-top: 1px solid #f1f5f9; }
    .salary-tag { font-size: 14px; font-weight: 700; color: var(--success); }

        /* Khu vực Chấm công chi tiết (Thu gọn tối đa chuẩn mobile) */
    #att-view label {
      font-size: 11px;
      margin-bottom: 2px;
      color: var(--muted);
    }
    #att-view input, #att-view select {
      min-height: 32px;
      height: 32px;
      padding: 3px 6px;
      font-size: 13px;
      border-radius: 6px;
      border-width: 1px;
    }
        .cfg-grid {
      display: grid;
      grid-template-columns: 98px 56px 1.2fr 0.8fr;
      gap: 5px;
      margin-bottom: 6px;
    }
    .entry-box {
      background: #f8fafc;
      padding: 6px;
      border-radius: 8px;
      border: 1px solid var(--border);
      margin-bottom: 6px;
      display: grid;
      grid-template-columns: 106px 48px 1fr 50px;
      gap: 5px;
      align-items: end;
    }

    .entry-box button {
      min-height: 32px;
      height: 32px;
      padding: 0 8px;
      font-size: 12px;
      border-radius: 6px;
    }
    .out-summary {
      background: #f8fafc;
      border: 1px solid var(--border);
      border-radius: 8px;
      padding: 6px 8px;
      font-size: 11px;
      line-height: 1.45;
      margin-bottom: 6px;
    }

       .table-scroll {
      width: 100%;
      max-width: 100%;
      max-height: 58vh;
      overflow-y: auto;
      overflow-x: hidden;
      border: 1px solid var(--border);
      border-radius: 10px;
      background: #fff;
    }
    .table-scroll table {
      display: table;
      width: 100%;
      max-width: 100%;
      border-collapse: collapse;
      table-layout: fixed;
      font-size: 11px;
    }
        .table-scroll th, .table-scroll td {
      border: 1px solid #e2e8f0;
      padding: 7px 0;
      text-align: center;
      white-space: nowrap;
      font-size: 11px;
    }
    .table-scroll td:last-child, .table-scroll th:last-child {
      white-space: normal;
      word-break: break-word;
      text-align: left;
      padding: 7px 4px;
    }
    .table-scroll th {
      position: sticky;
      top: 0;
      z-index: 10;
      background: #1e293b;
      color: #fff;
      font-size: 10px;
      padding: 8px 0;
    }

    .sun { background: #fef08a !important; font-weight: 700; }
    .active-row { outline: 2px solid var(--primary); background: #eff6ff; }


    /* Modal & Toast */
    .modal-overlay { display: none; position: fixed; inset: 0; background: rgba(15,23,42,0.55); align-items: center; justify-content: center; z-index: 100; padding: 16px; }
    .modal-box { background: #fff; width: 100%; max-width: 380px; border-radius: 16px; padding: 20px; }
    #toast { position: fixed; top: 14px; left: 50%; transform: translate(-50%, -80px); background: #1e293b; color: #fff; padding: 9px 16px; border-radius: 24px; font-size: 13px; z-index: 200; white-space: nowrap; transition: transform 0.25s; }
    #toast.show { transform: translate(-50%, 0); }
        /* Thanh trò chuyện chữ chạy (Ticker) */
    .chat-ticker-bar {
      background: #1e293b; color: #f8fafc; height: 34px;
      display: flex; align-items: center; overflow: hidden;
      border-bottom: 1px solid #334155; font-size: 12px;
    }
    .chat-btn-open {
      background: var(--primary); color: #fff; border-radius: 0;
      min-height: 34px; height: 34px; padding: 0 10px; font-size: 11px;
      flex-shrink: 0; white-space: nowrap; z-index: 2;
    }
    .marquee-wrap { flex: 1; overflow: hidden; white-space: nowrap; position: relative; cursor: pointer; }
    .marquee-text {
      display: inline-block; padding-left: 100%;
      animation: marqueeScroll 22s linear infinite;
    }
    .marquee-wrap:hover .marquee-text { animation-play-state: paused; }
    @keyframes marqueeScroll {
      0% { transform: translateX(0); }
      100% { transform: translateX(-100%); }
    }

  </style>
</head>
<body>
  <div id="toast">Thông báo</div>

  <!-- 1. MÀN HÌNH ĐĂNG NHẬP & ĐĂNG KÝ -->
  <div id="auth-screen">
    <div class="auth-card anim-up">
      <div style="text-align: center; margin-bottom: 18px;">
        <div style="font-size: 34px; margin-bottom: 6px;">💼</div>
        <h1 style="font-size: 20px; color: var(--primary);">Chấm Công Hành Chính</h1>
        <p style="font-size: 13px; color: var(--muted); margin-top: 4px;">Hệ thống tính lương & đồng bộ trực tuyến DJ&M</p>
      </div>

      <div class="auth-tabs">
        <button type="button" class="auth-tab active" id="tab-btn-login" onclick="switchAuthTab('login')">Đăng Nhập</button>
        <button type="button" class="auth-tab" id="tab-btn-reg" onclick="switchAuthTab('reg')">Đăng Ký Mới</button>
      </div>

      <!-- Form Đăng Nhập -->
      <div id="form-login" style="display: flex; flex-direction: column; gap: 12px;">
        <div>
          <label>Tên tài khoản:</label>
          <input type="text" id="login-user" placeholder="Nhập tên đăng nhập (hoặc admin)">
        </div>
        <div>
          <label>Mật khẩu:</label>
          <input type="password" id="login-pass" placeholder="Nhập mật khẩu..." onkeyup="if(event.key==='Enter') handleLogin()">
        </div>
        <button type="button" class="btn-primary" onclick="handleLogin()">Đăng Nhập Hệ Thống</button>
      </div>

      <!-- Form Đăng Ký -->
      <div id="form-reg" style="display: none; flex-direction: column; gap: 12px;">
        <div>
          <label>Tên tài khoản mới (viết liền không dấu):</label>
          <input type="text" id="reg-user" placeholder="VD: tuan_ms1">
        </div>
        <div>
          <label>Họ tên hiển thị:</label>
          <input type="text" id="reg-fullname" placeholder="VD: Võ Thanh Tuấn">
        </div>
        <div>
          <label>Mật khẩu (tối thiểu 4 ký tự):</label>
          <input type="password" id="reg-pass" placeholder="Tạo mật khẩu...">
        </div>
        <button type="button" class="btn-primary" onclick="handleRegister()">Tạo Tài Khoản & Vào Trang</button>
      </div>
    </div>
  </div>

  <!-- 2. GIAO DIỆN CHÍNH SAU KHI ĐĂNG NHẬP -->
  <div id="app-screen">
    <header>
      <div style="min-width: 0; flex: 1;">
        <div style="display: flex; align-items: center; gap: 6px; flex-wrap: wrap;">
          <h2 style="font-size: 16px;">Chấm Công HC</h2>
          <span id="user-badge" class="badge">User</span>
        </div>
        <div class="sync-dot" id="db-status">● Đang kết nối...</div>
      </div>
      <div style="display: flex; gap: 6px; flex-shrink: 0;">
        <button type="button" class="btn-outline btn-sm" onclick="openPassModal()">🔑 Đổi MK</button>
        <button type="button" class="btn-outline btn-sm" onclick="handleLogout()">Thoát</button>
      </div>
    </header>
    <!-- THANH TRÒ CHUYỆN CHỮ CHẠY -->
    <div class="chat-ticker-bar">
      <button type="button" class="chat-btn-open" onclick="openChatModal()">💬 Nhắn tin</button>
      <div class="marquee-wrap" onclick="openChatModal()">
        <div class="marquee-text" id="chat-marquee">Chào mừng mọi người đến với kênh trao đổi chung DJ&M!</div>
      </div>
    </div>

    <div class="container">
      <!-- KHU VỰC DÀNH RIÊNG CHO ADMIN: CHỌN TÀI KHOẢN ĐỂ XEM -->
      <div id="admin-panel" class="box anim-up" style="display: none;">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; padding-bottom: 8px; border-bottom: 1px solid var(--border);">
          <h3 style="font-size: 15px; color: var(--primary);">👑 Quản Lý Các Tài Khoản</h3>
          <span id="user-count" style="font-size: 12px; color: var(--muted);">0 tài khoản</span>
        </div>
        <p style="font-size: 12px; color: var(--muted); margin-bottom: 10px;">Bấm vào tên tài khoản bên dưới để xem danh sách nhân viên và bảng lương của người đó:</p>
        <div id="admin-user-list"></div>
      </div>

      <!-- KHU VỰC DANH SÁCH NHÂN VIÊN CỦA TÀI KHOẢN ĐANG CHỌN -->
      <div id="home-view" class="box anim-up" style="display: none;">
        <div id="admin-back-bar" style="display: none; margin-bottom: 10px; padding-bottom: 8px; border-bottom: 1px dashed var(--border);">
          <button type="button" class="btn-outline btn-sm" onclick="backToAdminList()">⬅ Quay lại danh sách tài khoản</button>
          <div style="font-size: 13px; font-weight: 700; color: var(--primary); margin-top: 6px;" id="viewing-user-label"></div>
        </div>

          <div style="display: flex; justify-content: space-between; align-items: center; gap: 8px; margin-bottom: 12px; flex-wrap: wrap;">
          <div>
            <h3 style="font-size: 15px;">Danh Sách Nhân Viên</h3>
            <span style="font-size: 12px; color: var(--muted);">Tổng thu nhập năm <b id="lbl-year">2026</b></span>
          </div>
          <div style="display: flex; gap: 6px; align-items: center;">
            <button type="button" class="btn-outline btn-sm" onclick="document.getElementById('import-old-file').click()">📥 Nạp file cũ</button>
            <input type="file" id="import-old-file" accept=".json" style="display: none;" onchange="importOldData(event)">
            <button type="button" class="btn-success btn-sm" onclick="addEmp()">+ Thêm NV</button>
          </div>
        </div>


        <div id="emp-list"></div>
      </div>

      <!-- KHU VỰC BẢNG CHẤM CÔNG CHI TIẾT TỪNG NGƯỜI -->
      <div id="att-view" class="box anim-up" style="display: none;">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; padding-bottom: 8px; border-bottom: 1px solid var(--border);">
          <button type="button" class="btn-outline btn-sm" onclick="backToEmpList()">⬅ Danh sách NV</button>
          <b id="cur-emp-name" style="color: var(--primary); font-size: 15px;"></b>
        </div>

               <!-- Hàng 1: Cấu hình Tháng, Năm, Lương CB, Trợ cấp -->
        <div class="cfg-grid">
          <div><label>Tháng</label><select id="sel-m" onchange="initSheet(true)"></select></div>
          <div><label>Năm</label><input type="number" id="inp-y" onchange="initSheet(true)"></div>
          <div><label>Lương CB</label><input type="number" id="inp-sal" oninput="saveEmpCfg()"></div>
          <div><label>Trợ cấp</label><input type="number" id="inp-allow" oninput="saveEmpCfg()"></div>
        </div>

        <!-- Hàng 2: Nhập Ngày, Giờ, Ghi chú & Nút Lưu trên cùng 1 hàng -->
        <div class="entry-box">
          <div><label>Ngày</label><select id="sel-day" onchange="onSelectDay()"></select></div>
          <div><label>Giờ</label><input type="number" id="inp-hrs" value="8" step="0.5"></div>
          <div><label>Ghi chú</label><input type="text" id="inp-note" placeholder="Nghỉ, TC..."></div>
          <button type="button" class="btn-primary" onclick="updateDay()">Lưu</button>
        </div>


        <!-- Bảng tổng hợp kết quả lương tháng -->
        <div class="out-summary" id="out-summary"></div>

        <!-- Bảng chi tiết 31 ngày -->
        <div class="table-scroll" id="table-container">
          <table>
             <thead>
              <tr>
                <th style="width: 10%; text-align: center;">Thứ</th>
                <th style="width: 12%; text-align: center;">Ngày</th>
                <th style="width: 9%; text-align: center;">Giờ</th>
                <th style="width: 11%; text-align: center;">Công</th>
                <th style="width: 10%; text-align: center;">1.5</th>
                <th style="width: 11%; text-align: center;">1.85</th>
                <th style="width: 9%; text-align: center;">CN</th>
                <th style="width: 28%; text-align: center;">Ghi chú</th>
              </tr>
            </thead>
            <tbody id="att-tbody"></tbody>
          </table>
        </div>
      </div>
    </div>
  </div>

  <!-- MODAL ĐỔI MẬT KHẨU -->
  <div id="pass-modal" class="modal-overlay" onclick="if(event.target===this) closePassModal()">
    <div class="modal-box anim-up">
      <h3 style="font-size: 17px; margin-bottom: 12px;">Đổi Mật Khẩu Tài Khoản</h3>
      <div style="margin-bottom: 14px;">
        <label>Mật khẩu mới (tối thiểu 4 ký tự):</label>
        <input type="password" id="new-pass-inp" placeholder="Nhập mật khẩu mới...">
      </div>
      <div style="display: flex; gap: 8px;">
        <button type="button" class="btn-outline" style="flex: 1;" onclick="closePassModal()">Hủy</button>
        <button type="button" class="btn-primary" style="flex: 1;" onclick="saveNewPass()">Cập nhật</button>
      </div>
    </div>
  </div>
    <!-- MODAL GỬI TIN NHẮN & XEM LỊCH SỬ CHAT -->
  <div id="chat-modal" class="modal-overlay" onclick="if(event.target===this) closeChatModal()">
    <div class="modal-box anim-up" style="max-width: 420px;">
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;">
        <h3 style="font-size: 16px; color: var(--primary);">💬 Bảng Tin Trò Chuyện Chung</h3>
        <button type="button" id="btn-clear-chat" class="btn-danger" style="display: none;" onclick="clearAllChat()">Xóa hết</button>
      </div>
      <div id="chat-history" style="max-height: 220px; overflow-y: auto; background: #f8fafc; border: 1px solid var(--border); border-radius: 10px; padding: 8px; margin-bottom: 10px; font-size: 13px; display: flex; flex-direction: column; gap: 6px;"></div>
      <div style="display: flex; gap: 6px;">
        <input type="text" id="chat-input" placeholder="Nhập lời nhắn gửi mọi người..." onkeyup="if(event.key==='Enter') sendChatMsg()">
        <button type="button" class="btn-primary" style="width: auto; padding: 0 16px;" onclick="sendChatMsg()">Gửi</button>
      </div>
      <button type="button" class="btn-outline" style="width: 100%; margin-top: 8px; min-height: 36px;" onclick="closeChatModal()">Đóng</button>
    </div>
  </div>

  <script>
    // Khóa zoom tuyệt đối trên điện thoại
    document.addEventListener('gesturestart', e => e.preventDefault());
    let lastTouch = 0;
    document.addEventListener('touchend', e => {
      const now = Date.now();
      if (now - lastTouch <= 300) e.preventDefault();
      lastTouch = now;
    }, false);

    // Nhánh lưu trữ độc lập trên Firebase của bạn (không đụng chạm Sổ Tay Bảo Trì)
        // Dùng chung URL chuẩn y hệt trang Sổ Tay Bảo Trì
    const PROJECT_ID = "data-80dc8-default-rtdb";
    const DB_URL = "https://" + PROJECT_ID + ".firebaseio.com";
    const DB_ROOT = DB_URL + "/chamcong_hc";
    const today = new Date();
    const curY = today.getFullYear(), curM = today.getMonth() + 1, curD = today.getDate();

    let loggedInUser = null;
    let viewingUser = null;
    let isSuperAdmin = false;
    let allUsers = {};
    let userData = {};
    let curEmpId = null;
    let isSunMap = {};

    const selM = document.getElementById('sel-m');
    for (let i = 1; i <= 12; i++) {
      const opt = document.createElement('option');
      opt.value = i; opt.text = "Tháng " + i;
      if (i === curM) opt.selected = true;
      selM.appendChild(opt);
    }
    document.getElementById('inp-y').value = curY;
    document.getElementById('lbl-year').textContent = curY;

    function showToast(msg) {
      const t = document.getElementById('toast');
      t.textContent = msg; t.classList.add('show');
      setTimeout(() => t.classList.remove('show'), 2500);
    }

    function switchAuthTab(mode) {
      document.getElementById('tab-btn-login').classList.toggle('active', mode === 'login');
      document.getElementById('tab-btn-reg').classList.toggle('active', mode === 'reg');
      document.getElementById('form-login').style.display = mode === 'login' ? 'flex' : 'none';
      document.getElementById('form-reg').style.display = mode === 'reg' ? 'flex' : 'none';
    }

        // 1. Kết nối & đồng bộ danh sách tài khoản
    async function syncUsers() {
      const st = document.getElementById('db-status');
      if (!allUsers.admin) {
        allUsers.admin = { password: "admin123", fullname: "Quản Trị Viên" };
      }
      try {
        const res = await fetch(`${DB_URL}/.json?t=${Date.now()}`);
        if (!res.ok) throw new Error("HTTP " + res.status);
        const allData = (await res.json()) || {};
        const remoteUsers = (allData.chamcong_hc && allData.chamcong_hc.users) ? allData.chamcong_hc.users : {};
        allUsers = { ...allUsers, ...remoteUsers };

        if (st) { st.textContent = "● Đã kết nối trực tuyến"; st.style.color = "var(--success)"; }
        return true;
      } catch (e) {
        if (st) { st.textContent = "● Lỗi: " + e.message; st.style.color = "var(--danger)"; }
        return false;
      }
    }

    // 2. Tự động kiểm tra ghi nhớ đăng nhập trên điện thoại
    async function checkAutoLogin() {
      const savedUser = localStorage.getItem('djm_cc_user');
      const savedPass = localStorage.getItem('djm_cc_pass');
      await syncUsers();

      if (savedUser && savedPass && allUsers[savedUser] && allUsers[savedUser].password === savedPass) {
        startSession(savedUser, true);
      }
    }
    checkAutoLogin();

    // 3. Xử lý Đăng Ký tài khoản mới
    async function handleRegister() {
      const u = document.getElementById('reg-user').value.trim().toLowerCase().replace(/[^a-z0-9_]/g, '');
      const fn = document.getElementById('reg-fullname').value.trim();
      const p = document.getElementById('reg-pass').value.trim();
      if (!u || u.length < 3) return showToast("Tên tài khoản tối thiểu 3 ký tự!");
      if (!fn) return showToast("Vui lòng nhập họ tên hiển thị!");
      if (p.length < 4) return showToast("Mật khẩu tối thiểu 4 ký tự!");

      showToast("Đang tạo tài khoản...");
      await syncUsers();
      if (allUsers[u]) return showToast("Tên tài khoản này đã tồn tại!");

      const newUserObj = { password: p, fullname: fn };
      try {
        const res = await fetch(`${DB_ROOT}/users/${u}.json`, {
          method: 'PUT',
          body: JSON.stringify(newUserObj)
        });
        if (!res.ok) throw new Error("HTTP " + res.status);
        allUsers[u] = newUserObj;
        showToast("Đăng ký thành công!");
        startSession(u);
      } catch (e) {
        showToast("Lỗi đăng ký: " + e.message);
      }
    }

    // 4. Xử lý Đăng Nhập
    async function handleLogin() {
      const u = document.getElementById('login-user').value.trim().toLowerCase();
      const p = document.getElementById('login-pass').value.trim();
      if (!u || !p) return showToast("Nhập đủ tên tài khoản và mật khẩu!");

      showToast("Đang đăng nhập...");
      await syncUsers();
      if (!allUsers[u] || allUsers[u].password !== p) {
        return showToast("Sai tên tài khoản hoặc mật khẩu!");
      }
      startSession(u);
    }

    // 5. Vào phiên làm việc & Lưu ghi nhớ thiết bị
    async function startSession(username, isAuto = false) {
      loggedInUser = username;
      isSuperAdmin = (username === 'admin');

      localStorage.setItem('djm_cc_user', username);
      localStorage.setItem('djm_cc_pass', allUsers[username].password);

      document.getElementById('auth-screen').style.display = 'none';
      document.getElementById('app-screen').style.display = 'block';

      const badge = document.getElementById('user-badge');
      badge.textContent = isSuperAdmin ? "👑 Admin Tổng" : `👤 ${allUsers[username].fullname}`;

      if (isSuperAdmin) {
        openAdminDashboard();
      } else {
        document.getElementById('admin-panel').style.display = 'none';
        document.getElementById('admin-back-bar').style.display = 'none';
        await loadUserWorkData(username);
      }
      if (isAuto) showToast(`Chào mừng ${allUsers[username].fullname} quay lại!`);
    }

    // 6. Đăng xuất & Xóa ghi nhớ thiết bị
    function handleLogout() {
      localStorage.removeItem('djm_cc_user');
      localStorage.removeItem('djm_cc_pass');

      loggedInUser = null; viewingUser = null; isSuperAdmin = false; userData = {};
      document.getElementById('login-pass').value = '';
      document.getElementById('app-screen').style.display = 'none';
      document.getElementById('auth-screen').style.display = 'flex';
      showToast("Đã đăng xuất!");
    }


            // Giao diện Quản trị viên: Hiển thị danh sách các tài khoản & Nút xóa
    async function openAdminDashboard() {
      await syncUsers();
      document.getElementById('home-view').style.display = 'none';
      document.getElementById('att-view').style.display = 'none';
      document.getElementById('admin-panel').style.display = 'block';

      const listEl = document.getElementById('admin-user-list');
      listEl.innerHTML = '';
      const keys = Object.keys(allUsers);
      document.getElementById('user-count').textContent = `${keys.length} tài khoản`;

      keys.forEach(u => {
        const info = allUsers[u];
        const delBtn = u !== 'admin'
          ? `<button type="button" class="btn-danger" onclick="event.stopPropagation(); adminDeleteUser('${u}')">Xóa</button>`
          : '';

        listEl.innerHTML += `
          <div class="emp-card" style="cursor: pointer;" onclick="adminInspectUser('${u}')">
            <div style="min-width: 0; flex: 1;">
              <div style="font-weight: 700; font-size: 15px; color: var(--primary);">
                ${u === 'admin' ? '👑' : '👤'} ${info.fullname}
              </div>
              <div style="font-size: 12px; color: var(--muted);">Tài khoản: <b>${u}</b></div>
            </div>
            <div style="display: flex; gap: 6px; align-items: center; flex-shrink: 0;">
              <button type="button" class="btn-outline btn-sm">Xem ➔</button>
              ${delBtn}
            </div>
          </div>`;
      });
    }

    // Xóa tài khoản và toàn bộ dữ liệu chấm công của tài khoản đó trên Firebase
    async function adminDeleteUser(targetUser) {
      if (targetUser === 'admin') return showToast("Không thể xóa tài khoản Admin gốc!");
      const fullName = allUsers[targetUser]?.fullname || targetUser;
      if (!confirm(`⚠️ CẢNH BÁO: Bạn có chắc chắn muốn XÓA VĨNH VIỄN tài khoản "${fullName}" (${targetUser}) cùng toàn bộ dữ liệu chấm công của người này không?`)) {
        return;
      }

      showToast("Đang xóa tài khoản & dữ liệu...");
      try {
        await fetch(`${DB_ROOT}/users/${targetUser}.json`, { method: 'DELETE' });
        await fetch(`${DB_ROOT}/data/${targetUser}.json`, { method: 'DELETE' });
        delete allUsers[targetUser];
        showToast(`Đã xóa sạch tài khoản ${targetUser}!`);
        openAdminDashboard();
      } catch (e) {
        showToast("Lỗi khi xóa tài khoản!");
      }
    }


    async function adminInspectUser(targetUser) {
      document.getElementById('admin-panel').style.display = 'none';
      document.getElementById('admin-back-bar').style.display = 'block';
      document.getElementById('viewing-user-label').textContent = `Đang xem dữ liệu của: ${allUsers[targetUser].fullname} (${targetUser})`;
      await loadUserWorkData(targetUser);
    }

    function backToAdminList() {
      openAdminDashboard();
    }

    // Tải dữ liệu chấm công riêng của 1 tài khoản từ Firebase
    async function loadUserWorkData(targetUser) {
      viewingUser = targetUser;
      showToast("Đang tải dữ liệu...");
      try {
        const res = await fetch(`${DB_ROOT}/data/${targetUser}.json?t=${Date.now()}`);
        userData = (await res.json()) || {};
        if (!userData.empIds) userData.empIds = [];
        document.getElementById('att-view').style.display = 'none';
        document.getElementById('home-view').style.display = 'block';
        renderEmpList();
      } catch (e) { showToast("Lỗi tải dữ liệu!"); }
    }

    async function saveUserWorkData() {
      if (!viewingUser) return;
      try {
        await fetch(`${DB_ROOT}/data/${viewingUser}.json`, {
          method: 'PUT', body: JSON.stringify(userData)
        });
      } catch (e) { showToast("Lỗi đồng bộ lên mạng!"); }
    }

    // Đổi mật khẩu tài khoản hiện tại
    function openPassModal() { document.getElementById('pass-modal').style.display = 'flex'; }
    function closePassModal() { document.getElementById('pass-modal').style.display = 'none'; }
    async function saveNewPass() {
      const np = document.getElementById('new-pass-inp').value.trim();
      if (np.length < 4) return showToast("Mật khẩu tối thiểu 4 ký tự!");
      try {
        await fetch(`${DB_ROOT}/users/${loggedInUser}/password.json`, {
          method: 'PUT', body: JSON.stringify(np)
        });
        allUsers[loggedInUser].password = np;
        document.getElementById('new-pass-inp').value = '';
        closePassModal();
        showToast("Đã đổi mật khẩu thành công!");
      } catch (e) { showToast("Lỗi đổi mật khẩu!"); }
    }
    // --- QUẢN LÝ NHÂN VIÊN & TÍNH LƯƠNG (GIỮ NGUYÊN 100% CÔNG THỨC GỐC) ---
    function getQuickSalaryForMonth(id, m, y) {
      const attKey = `att_${id}_${m}_${y}`;
      const data = userData[attKey];
      if (!data) return 0;

      const sal = parseFloat(userData[`sal_${id}`]) || 6000000;
      const allow = parseFloat(userData[`allow_${id}`]) || 500000;
      let tc = 0, tcn = 0, tt1 = 0, tt2 = 0, totalMeal = 0, hasData = false;
      const totalDays = new Date(y, m, 0).getDate();
      const weekGroups = {};

      for (let d = 1; d <= totalDays; d++) {
        const dayData = data[d];
        const h = dayData ? (typeof dayData === 'object' ? parseFloat(dayData.hrs) : parseFloat(dayData)) : 0;
        if (h > 0) {
          hasData = true;
          const w = new Date(y, m - 1, d).getDay();
          if (w === 0) { tcn += h; }
          else {
            tc += h <= 8 ? Math.round((h / 8) * 100) / 100 : 1;
            if (h > 8) {
              const ot = h - 8;
              if (ot <= 4) tt1 += ot; else { tt1 += 4; tt2 += (ot - 4); }
            }
            if (h >= 12) totalMeal += 12000;
            const dateObj = new Date(y, m - 1, d), dayOfWeek = dateObj.getDay();
            const currentMonday = new Date(dateObj);
            currentMonday.setDate(dateObj.getDate() - (dayOfWeek === 0 ? 6 : dayOfWeek - 1));
            const weekKey = currentMonday.toDateString();
            if (!weekGroups[weekKey]) weekGroups[weekKey] = [];
            weekGroups[weekKey].push({ ot: h > 8 ? (h - 8) : 0 });
          }
        }
      }

      if (!hasData) return 0;
      for (const key in weekGroups) {
        let over6Count = 0;
        weekGroups[key].forEach(item => { if (item && item.ot > 6) over6Count++; });
        if (over6Count === 2) totalMeal += 20000;
        else if (over6Count === 3) totalMeal += 50000;
        else if (over6Count === 4) totalMeal += 90000;
        else if (over6Count === 5) totalMeal += 140000;
        else if (over6Count >= 6) totalMeal += 200000;
      }

      tc = Math.round(tc * 100) / 100;
      const dp = sal / 26, hp = dp / 8, bh = sal * 0.105, cd = 37000;
      return Math.round((tc * dp) + (tcn * hp * 2) + (tt1 * hp * 1.5) + (tt2 * hp * 1.85) + allow + totalMeal - bh - cd);
    }

    function renderEmpList() {
      const listEl = document.getElementById('emp-list');
      const selectedYear = parseInt(document.getElementById('inp-y').value) || curY;
      document.getElementById('lbl-year').textContent = selectedYear;
      listEl.innerHTML = '';

      if (!userData.empIds || userData.empIds.length === 0) {
        listEl.innerHTML = `<p style="text-align:center; color:var(--muted); padding:24px 0; font-size:13px;">Chưa có nhân viên nào, hãy bấm <b>+ Thêm NV</b>!</p>`;
        return;
      }

      userData.empIds.forEach(id => {
        const name = userData[`name_${id}`] || `Nhân viên ${id}`;
        let totalYearSalary = 0;
        for (let m = 1; m <= 12; m++) totalYearSalary += getQuickSalaryForMonth(id, m, selectedYear);

        listEl.innerHTML += `
          <div class="emp-card">
            <input type="text" class="inp-name" value="${name}" onchange="saveEmpName(${id}, this.value)" placeholder="Nhập tên nhân viên...">
            <div class="card-actions">
              <span class="salary-tag">${totalYearSalary.toLocaleString('vi-VN')} đ</span>
              <div style="display:flex; gap:6px;">
                <button type="button" class="btn-primary btn-sm" style="width:auto;" onclick="openAttSheet(${id})">Chấm công</button>
                <button type="button" class="btn-danger" onclick="delEmp(${id})">Xóa</button>
              </div>
            </div>
          </div>`;
      });
    }

    async function addEmp() {
      const ids = userData.empIds || [];
      const nextId = ids.length > 0 ? Math.max(...ids) + 1 : 1;
      ids.push(nextId); userData.empIds = ids;
      renderEmpList(); await saveUserWorkData();
      showToast("Đã thêm nhân viên mới!");
    }

    async function saveEmpName(id, val) {
      const clean = val.trim(); if (!clean) return;
      userData[`name_${id}`] = clean; await saveUserWorkData();
      showToast("Đã cập nhật tên!");
    }

    async function delEmp(id) {
      const name = userData[`name_${id}`] || `Nhân viên ${id}`;
      if (!confirm(`⚠️ CẢNH BÁO: Xóa toàn bộ dữ liệu lương của "${name}"?`)) return;
      userData.empIds = (userData.empIds || []).filter(item => item !== id);
      Object.keys(userData).forEach(k => {
        if (k.startsWith(`name_${id}`) || k.startsWith(`sal_${id}`) || k.startsWith(`allow_${id}`) || k.startsWith(`att_${id}_`)) delete userData[k];
      });
      renderEmpList(); await saveUserWorkData();
      showToast("Đã xóa nhân viên!");
    }
    // --- BẢNG CHẤM CÔNG CHI TIẾT TỪNG NHÂN VIÊN ---
    function openAttSheet(id) {
      curEmpId = id;
      document.getElementById('cur-emp-name').textContent = userData[`name_${id}`] || `Nhân viên ${id}`;
      document.getElementById('inp-sal').value = userData[`sal_${id}`] || "6000000";
      document.getElementById('inp-allow').value = userData[`allow_${id}`] || "500000";
      document.getElementById('home-view').style.display = 'none';
      document.getElementById('att-view').style.display = 'block';
      initSheet(false);
    }

    function backToEmpList() {
      document.getElementById('att-view').style.display = 'none';
      document.getElementById('home-view').style.display = 'block';
      renderEmpList();
    }

    async function saveEmpCfg() {
      if (!curEmpId) return;
      userData[`sal_${curEmpId}`] = document.getElementById('inp-sal').value;
      userData[`allow_${curEmpId}`] = document.getElementById('inp-allow').value;
      calcSheet();
      await saveUserWorkData();
    }

    function initSheet(isMonthChange) {
      const m = parseInt(document.getElementById('sel-m').value);
      const y = parseInt(document.getElementById('inp-y').value) || curY;
      const totalDays = new Date(y, m, 0).getDate();
      const tbody = document.getElementById('att-tbody');
      const selDay = document.getElementById('sel-day');
      tbody.innerHTML = ''; selDay.innerHTML = '';

      const attKey = `att_${curEmpId}_${m}_${y}`;
      const data = userData[attKey] || {};
      const days = ["CN", "T2", "T3", "T4", "T5", "T6", "T7"];
      isSunMap = {};

      for (let d = 1; d <= totalDays; d++) {
        const w = new Date(y, m - 1, d).getDay();
        isSunMap[d] = (w === 0);

        const opt = document.createElement('option');
        opt.value = d; opt.text = `Ngày ${d} (${days[w]})`;
        if (!isMonthChange && d === curD && m === curM && y === curY) opt.selected = true;
        else if (isMonthChange && d === 1) opt.selected = true;
        selDay.appendChild(opt);

        const tr = document.createElement('tr');
        tr.id = `row-${d}`;
        if (w === 0) tr.className = 'sun';
        tr.onclick = () => { selDay.value = d; onSelectDay(); };
        tr.innerHTML = `<td>${days[w]}</td><td>${d}/${m}</td><td id="h-${d}">0</td><td id="c-${d}">0</td><td id="t1-${d}">0</td><td id="t2-${d}">0</td><td id="cn-${d}">0</td><td id="n-${d}" style="text-align:left;padding-left:6px;color:#64748b;font-style:italic;">-</td>`;
        tbody.appendChild(tr);

        if (data[d]) {
          const hrs = typeof data[d] === 'object' ? data[d].hrs : data[d];
          const note = typeof data[d] === 'object' ? (data[d].note || '') : '';
          renderRowValues(d, hrs, note);
        }
      }
      calcSheet();
      setTimeout(onSelectDay, 120);
    }

    function renderRowValues(d, h, n) {
      let c = 0, cn = 0, t1 = 0, t2 = 0;
      if (h > 0) {
        if (isSunMap[d]) { cn = h; }
        else {
          c = h <= 8 ? Math.round((h / 8) * 100) / 100 : 1;
          if (h > 8) {
            const ot = h - 8;
            if (ot <= 4) t1 = ot; else { t1 = 4; t2 = ot - 4; }
          }
        }
      }
      document.getElementById(`h-${d}`).textContent = h;
      document.getElementById(`c-${d}`).textContent = c;
      document.getElementById(`t1-${d}`).textContent = t1;
      document.getElementById(`t2-${d}`).textContent = t2;
      document.getElementById(`cn-${d}`).textContent = cn;
      document.getElementById(`n-${d}`).textContent = n || "-";
    }

    function onSelectDay() {
      const d = document.getElementById('sel-day').value;
      const target = document.getElementById(`row-${d}`);
      if (!target) return;
      document.querySelectorAll('#att-tbody tr').forEach(r => r.classList.remove('active-row'));
      target.classList.add('active-row');

      const container = document.getElementById('table-container');
      container.scrollTo({ top: target.offsetTop - 36, behavior: 'smooth' });

      const curH = parseFloat(document.getElementById(`h-${d}`).textContent);
      document.getElementById('inp-hrs').value = curH > 0 ? curH : 8;
      const curN = document.getElementById(`n-${d}`).textContent;
      document.getElementById('inp-note').value = curN === '-' ? '' : curN;
    }

    async function updateDay() {
      const d = document.getElementById('sel-day').value;
      const h = parseFloat(document.getElementById('inp-hrs').value) || 0;
      const n = document.getElementById('inp-note').value.trim();
      renderRowValues(d, h, n);

      const m = document.getElementById('sel-m').value;
      const y = document.getElementById('inp-y').value;
      const attKey = `att_${curEmpId}_${m}_${y}`;
      if (!userData[attKey]) userData[attKey] = {};
      userData[attKey][d] = { hrs: h, note: n };

      calcSheet();
      showToast("Đang lưu công...");
      await saveUserWorkData();
      showToast(`Đã lưu ngày ${d}/${m}!`);
    }

    function calcSheet() {
      const m = parseInt(document.getElementById('sel-m').value);
      const y = parseInt(document.getElementById('inp-y').value) || curY;
      const totalDays = new Date(y, m, 0).getDate();
      const sal = parseFloat(document.getElementById('inp-sal').value) || 0;
      const allow = parseFloat(document.getElementById('inp-allow').value) || 0;

      let tc = 0, tcn = 0, tt1 = 0, tt2 = 0, totalMeal = 0;
      const weekGroups = {};

      for (let d = 1; d <= totalDays; d++) {
        const h = parseFloat(document.getElementById(`h-${d}`).textContent) || 0;
        tc += parseFloat(document.getElementById(`c-${d}`).textContent) || 0;
        tcn += parseFloat(document.getElementById(`cn-${d}`).textContent) || 0;
        tt1 += parseFloat(document.getElementById(`t1-${d}`).textContent) || 0;
        tt2 += parseFloat(document.getElementById(`t2-${d}`).textContent) || 0;

        if (h > 0 && !isSunMap[d]) {
          if (h >= 12) totalMeal += 12000;
          const dateObj = new Date(y, m - 1, d), dayOfWeek = dateObj.getDay();
          const currentMonday = new Date(dateObj);
          currentMonday.setDate(dateObj.getDate() - (dayOfWeek === 0 ? 6 : dayOfWeek - 1));
          const weekKey = currentMonday.toDateString();
          if (!weekGroups[weekKey]) weekGroups[weekKey] = [];
          weekGroups[weekKey].push({ ot: h > 8 ? (h - 8) : 0 });
        }
      }

      for (const key in weekGroups) {
        let over6Count = 0;
        weekGroups[key].forEach(item => { if (item && item.ot > 6) over6Count++; });
        if (over6Count === 2) totalMeal += 20000;
        else if (over6Count === 3) totalMeal += 50000;
        else if (over6Count === 4) totalMeal += 90000;
        else if (over6Count === 5) totalMeal += 140000;
        else if (over6Count >= 6) totalMeal += 200000;
      }

      tc = Math.round(tc * 100) / 100;
      const dp = sal / 26, hp = dp / 8, bh = sal * 0.105, cd = 37000;
      const total = Math.round((tc * dp) + (tcn * hp * 2) + (tt1 * hp * 1.5) + (tt2 * hp * 1.85) + allow + totalMeal - bh - cd);

      document.getElementById('out-summary').innerHTML = `
        <div><b>Công:</b> ${tc} | <b>TC1.5:</b> ${tt1}h | <b>TC1.85:</b> ${tt2}h | <b>CN:</b> ${tcn}h</div>
        <div style="color:#d97706;"><b>Tiền ăn:</b> +${totalMeal.toLocaleString('vi-VN')}đ | <span style="color:#dc2626;"><b>BH+CĐ:</b> -${(Math.round(bh) + cd).toLocaleString('vi-VN')}đ</span></div>
        <div style="color:var(--success); font-size:14px; margin-top:2px;"><b>💰 Thực nhận: ${total.toLocaleString('vi-VN')} VND</b></div>
      `;
    }
                // Bộ khôi phục chuẩn xác 100%: Lấy đầy đủ Tên (n-1, name-id-1...), Lương, Trợ cấp & Bảng công
    function importOldData(event) {
      const file = event.target.files[0];
      if (!file || !viewingUser) return;

      if (!confirm("⚠️ Dữ liệu từ file sao lưu cũ sẽ được nạp vào tài khoản hiện tại và đồng bộ lên mạng. Bạn có muốn tiếp tục?")) {
        event.target.value = '';
        return;
      }

      const reader = new FileReader();
      reader.onload = async function(e) {
        try {
          let raw = JSON.parse(e.target.result);

          // 1. Tự động bóc các lớp bọc ngoài nếu có
          for (let i = 0; i < 3; i++) {
            if (raw && typeof raw === 'object' && !Array.isArray(raw)) {
              const keys = Object.keys(raw);
              if (keys.length === 1 && typeof raw[keys[0]] === 'object' && raw[keys[0]] !== null) raw = raw[keys[0]];
              else if (raw.djm_backup) raw = typeof raw.djm_backup === 'string' ? JSON.parse(raw.djm_backup) : raw.djm_backup;
              else if (raw.data && typeof raw.data === 'object') raw = raw.data;
              else break;
            }
          }

          const imported = {};
          const foundIds = new Set();

          // 2. Quét toàn bộ khóa của phần Chấm Công Hành Chính (n-1, s-1, a-1, att-id-1-12-2026...)
          Object.keys(raw).forEach(k => {
            // Bỏ qua các khóa của tab khác như ntv-1 (nhân viên thời vụ) hoặc djm-...
            if (/^(ntv|pt2|djm|sp|may)/i.test(k)) return;

            const match = k.match(/^(?:hc[_-])?(n|name|ten|s|sal|a|allow|att)(?:[_-]id)?[_-](\d+)(.*)$/i);
            if (match) {
              let prefix = match[1].toLowerCase();
              if (prefix === 'n' || prefix === 'ten') prefix = 'name';
              else if (prefix === 's') prefix = 'sal';
              else if (prefix === 'a') prefix = 'allow';

              const id = Number(match[2]);
              const tail = match[3].replace(/-/g, '_');
              foundIds.add(id);

              const cleanKey = `${prefix}_${id}${tail}`;
              let val = raw[k];
              if (prefix === 'att' && typeof val === 'string') {
                try { val = JSON.parse(val); } catch (_) {}
              }
              imported[cleanKey] = val;
            }
          });

          imported.empIds = Array.from(foundIds).sort((a, b) => a - b);

          if (imported.empIds.length === 0) {
            alert("⚠️ Không tìm thấy dữ liệu Chấm Công Hành Chính trong file này!");
            event.target.value = '';
            return;
          }

          showToast("Đang nạp & đồng bộ lên mạng...");
          userData = imported;
          renderEmpList();
          await saveUserWorkData();
          showToast(`Đã khôi phục thành công ${imported.empIds.length} nhân viên!`);
        } catch (err) {
          alert("Lỗi đọc file: " + err.message);
        }
        event.target.value = '';
      };
      reader.readAsText(file);
    }
        // --- HỆ THỐNG TRÒ CHUYỆN CHỮ CHẠY TRỰC TUYẾN ---
    let chatList = [];

    async function loadChatMessages() {
      try {
        const res = await fetch(`${DB_ROOT}/chat.json?t=${Date.now()}`);
        if (!res.ok) return;
        const data = (await res.json()) || {};
        chatList = Object.values(data).slice(-15); // Giữ 15 tin mới nhất

        const marqueeEl = document.getElementById('chat-marquee');
        if (chatList.length === 0) {
          marqueeEl.textContent = "Chưa có tin nhắn mới — Bấm 'Nhắn tin' để trò chuyện cùng mọi người!";
        } else {
          marqueeEl.textContent = chatList.map(m => `[${m.sender}]: ${m.text}`).join("     ✦     ");
        }
        renderChatHistory();
      } catch (_) {}
    }

    // Tự động tải tin nhắn mỗi 6 giây
    setInterval(() => { if (loggedInUser) loadChatMessages(); }, 6000);

    function openChatModal() {
      document.getElementById('chat-modal').style.display = 'flex';
      document.getElementById('btn-clear-chat').style.display = isSuperAdmin ? 'inline-flex' : 'none';
      loadChatMessages();
      setTimeout(() => document.getElementById('chat-input').focus(), 100);
    }

    function closeChatModal() {
      document.getElementById('chat-modal').style.display = 'none';
    }

    function renderChatHistory() {
      const box = document.getElementById('chat-history');
      if (!box) return;
      if (chatList.length === 0) {
        box.innerHTML = `<div style="text-align:center; color:var(--muted); padding:20px;">Chưa có tin nhắn nào.</div>`;
        return;
      }
      box.innerHTML = chatList.map(m => `
        <div style="background:#fff; padding:6px 10px; border-radius:8px; border:1px solid #e2e8f0;">
          <div style="display:flex; justify-content:space-between; font-size:11px; color:var(--muted); margin-bottom:2px;">
            <b style="color:var(--primary);">${m.sender}</b>
            <span>${m.time || ''}</span>
          </div>
          <div style="color:var(--text); word-break:break-word;">${m.text}</div>
        </div>
      `).join('');
      box.scrollTop = box.scrollHeight;
    }

    async function sendChatMsg() {
      const inp = document.getElementById('chat-input');
      const text = inp.value.trim();
      if (!text || !loggedInUser) return;

      const senderName = isSuperAdmin ? "👑 Admin" : (allUsers[loggedInUser]?.fullname || loggedInUser);
      const now = new Date();
      const timeStr = `${String(now.getHours()).padStart(2,'0')}:${String(now.getMinutes()).padStart(2,'0')} ${now.getDate()}/${now.getMonth()+1}`;

      inp.value = '';
      try {
        await fetch(`${DB_ROOT}/chat.json`, {
          method: 'POST',
          body: JSON.stringify({ sender: senderName, text, time: timeStr })
        });
        await loadChatMessages();
      } catch (e) {
        showToast("Lỗi gửi tin nhắn!");
      }
    }

    async function clearAllChat() {
      if (!isSuperAdmin || !confirm("Xóa toàn bộ tin nhắn trên bảng tin?")) return;
      await fetch(`${DB_ROOT}/chat.json`, { method: 'DELETE' });
      chatList = [];
      loadChatMessages();
      showToast("Đã dọn sạch bảng tin!");
    }

  </script>
</body>
</html>

