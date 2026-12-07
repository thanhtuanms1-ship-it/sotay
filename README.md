<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, minimum-scale=1.0, maximum-scale=1.0, user-scalable=no">
  <title> Sổ Tay Bảo Trì</title>
  <style>
    :root {
      --primary: #2563eb; --primary-dark: #1d4ed8; --primary-light: #eff6ff;
      --bg: #f1f5f9; --card: #ffffff; --text: #0f172a; --muted: #64748b;
      --border: #cbd5e1; --danger: #ef4444; --success: #10b981;
      --safe-bottom: env(safe-area-inset-bottom, 0px);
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

    @keyframes slideUp { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }
    @keyframes slideTab { from { opacity: 0; transform: translateX(12px); } to { opacity: 1; transform: translateX(0); } }
    .anim-up { animation: slideUp 0.3s ease forwards; }
    .anim-tab { animation: slideTab 0.25s ease forwards; }

    /* Ép tất cả nút và ô nhập liệu nằm gọn 100% trong khung điện thoại */
    button {
      cursor: pointer; border: none; border-radius: 10px; min-height: 44px;
      padding: 10px 14px; font-weight: 600; font-size: 15px;
      display: inline-flex; align-items: center; justify-content: center; gap: 6px;
      transition: transform 0.12s, background 0.2s; touch-action: manipulation;
    }
    button:active { transform: scale(0.97); }
    .btn-primary { background: var(--primary); color: #fff; width: 100%; }
    .btn-outline { background: #fff; color: var(--text); border: 1.5px solid var(--border); width: 100%; }
    .btn-sm { min-height: 34px; padding: 5px 10px; font-size: 12px; border-radius: 8px; width: auto; }
    .btn-danger {
      background: #fee2e2;
      color: var(--danger);
      min-height: 28px;
      padding: 4px 7px;
      font-size: 11px;
      border-radius: 6px;
      width: auto;
      white-space: nowrap;
    }


    .field-group { width: 100%; min-width: 0; }
    label { display: block; font-size: 13px; font-weight: 600; margin-bottom: 4px; color: #334155; }
    input, textarea {
      display: block; width: 100%; max-width: 100%; min-width: 0;
      min-height: 44px; padding: 10px 12px;
      border: 1.5px solid var(--border); border-radius: 10px;
      font-size: 16px; background: #fff; color: var(--text);
      -webkit-appearance: none; appearance: none;
    }
    input[type="date"] {
      display: flex; align-items: center; height: 44px; line-height: 22px;
    }
    input:focus, textarea:focus { outline: none; border-color: var(--primary); box-shadow: 0 0 0 3px rgba(37,99,235,0.12); }

    /* Màn hình chọn quyền */
    #welcome-screen {
      min-height: 100vh; width: 100%; display: flex; align-items: center; justify-content: center;
      padding: 16px; background: linear-gradient(160deg, #dbeafe 0%, #f1f5f9 60%);
    }
    .welcome-card {
      background: var(--card); padding: 28px 20px; border-radius: 18px;
      width: 100%; max-width: 380px; box-shadow: 0 10px 25px rgba(15,23,42,0.08); text-align: center;
    }
    .app-icon {
      width: 56px; height: 56px; background: var(--primary-light); color: var(--primary);
      border-radius: 14px; display: flex; align-items: center; justify-content: center;
      font-size: 26px; margin: 0 auto 12px;
    }
    .welcome-card h1 { font-size: 20px; margin-bottom: 6px; }
    .welcome-card p { color: var(--muted); font-size: 13px; margin-bottom: 20px; }
    .role-stack { display: flex; flex-direction: column; gap: 10px; width: 100%; }
    #admin-login-box { display: none; margin-top: 16px; padding-top: 16px; border-top: 1px solid var(--border); text-align: left; }

    /* Giao diện chính */
    #main-app { display: none; width: 100%; max-width: 600px; margin: 0 auto; padding-bottom: calc(78px + var(--safe-bottom)); }
    header {
      position: sticky; top: 0; z-index: 40; width: 100%;
      background: rgba(255,255,255,0.96); backdrop-filter: blur(8px);
      padding: 10px 14px; border-bottom: 1px solid var(--border);
      display: flex; justify-content: space-between; align-items: center; gap: 8px;
    }
    header h2 { font-size: 16px; white-space: nowrap; }
    .sync-dot { font-size: 11px; color: var(--success); font-weight: 500; }
    .header-actions { display: flex; align-items: center; gap: 6px; flex-shrink: 0; }
    .badge { padding: 3px 8px; border-radius: 12px; font-size: 11px; font-weight: 700; }
    .badge-admin { background: #dcfce7; color: #166534; }
    .badge-guest { background: #e2e8f0; color: #475569; }

    .container { width: 100%; padding: 12px; }
    .tab-content { display: none; width: 100%; }
    .tab-content.active { display: block; }

    /* Khung nhập liệu Admin gọn gàng */
    .form-card {
      width: 100%; background: var(--card); border-radius: 14px;
      padding: 14px; margin-bottom: 12px; border: 1px solid var(--border);
      box-shadow: 0 2px 6px rgba(0,0,0,0.02);
    }
    .form-header { display: flex; justify-content: space-between; align-items: center; cursor: pointer; }
    .form-header h3 { font-size: 15px; color: var(--primary); }
    .form-body { margin-top: 12px; display: flex; flex-direction: column; gap: 10px; width: 100%; }

    /* Thanh tìm kiếm */
    .search-box { position: relative; width: 100%; margin-bottom: 12px; }
    .search-box input { padding-left: 36px; border-radius: 12px; }
    .search-box span { position: absolute; left: 12px; top: 50%; transform: translateY(-50%); color: var(--muted); font-size: 14px; }

    /* Thẻ hiển thị danh sách dữ liệu */
    .record-list { display: flex; flex-direction: column; gap: 10px; width: 100%; }
    .item-card {
      width: 100%; background: var(--card); border-radius: 12px;
      padding: 12px 14px; border: 1px solid var(--border); word-break: break-word;
    }
    .item-top { display: flex; justify-content: space-between; align-items: center; gap: 8px; margin-bottom: 8px; padding-bottom: 6px; border-bottom: 1px solid #f1f5f9; }
    .item-date { font-size: 12px; color: var(--muted); background: #f1f5f9; padding: 3px 8px; border-radius: 6px; font-weight: 600; }
    .item-row { font-size: 14px; margin-bottom: 4px; line-height: 1.4; }
    .item-label { color: var(--muted); font-size: 13px; }
    .item-note { margin-top: 6px; padding: 8px 10px; background: #f8fafc; border-radius: 8px; font-size: 13px; color: #334155; white-space: pre-line; }
    .empty-state { text-align: center; padding: 28px 12px; color: var(--muted); font-size: 14px; }

    /* Thanh điều hướng dưới đáy */
    .bottom-nav {
      position: fixed; bottom: 0; left: 0; right: 0; z-index: 50; width: 100%;
      background: rgba(255,255,255,0.98); border-top: 1px solid var(--border);
      display: flex; padding: 6px 6px calc(6px + var(--safe-bottom));
    }
    .nav-item { flex: 1; background: transparent; color: var(--muted); flex-direction: column; gap: 2px; min-height: 48px; padding: 4px; border-radius: 10px; font-size: 11px; }
    .nav-item .nav-icon { font-size: 19px; }
    .nav-item.active { color: var(--primary); background: var(--primary-light); }

    /* Modal Đổi MK & Toast */
    .modal-overlay { display: none; position: fixed; inset: 0; background: rgba(15,23,42,0.55); align-items: flex-end; justify-content: center; z-index: 100; }
    .modal-sheet { background: #fff; width: 100%; max-width: 500px; border-radius: 18px 18px 0 0; padding: 20px 16px calc(20px + var(--safe-bottom)); }
    #toast { position: fixed; top: 14px; left: 50%; transform: translate(-50%, -80px); background: #1e293b; color: #fff; padding: 9px 16px; border-radius: 24px; font-size: 13px; z-index: 200; white-space: nowrap; transition: transform 0.25s; }
    #toast.show { transform: translate(-50%, 0); }
    .admin-only { display: none; }
              .cut-grid {
      width: 100%; background: var(--card); border-radius: 12px;
      border: 1px solid var(--border); overflow: hidden; font-size: 13px;
    }
    .cut-row {
      display: grid;
      grid-template-columns: minmax(0, 1fr) 82px 82px;
      align-items: center;
      border-bottom: 1px solid var(--border);
    }
    .cut-row.is-admin {
      grid-template-columns: minmax(0, 1fr) 76px 76px 52px;
    }
    .cut-row:last-child { border-bottom: none; }
    .cut-head { background: #f8fafc; font-weight: 700; color: #334155; font-size: 12px; }
    .cut-cell {
      padding: 12px 6px; text-align: center;
      border-right: 1px solid #f1f5f9; word-break: break-word;
    }
    .cut-cell:last-child { border-right: none; }
    .cut-cell.col-code {
      text-align: left; padding-left: 14px; font-weight: 700; color: var(--primary); font-size: 14px;
    }


    .btn-ok { background: #e0f2fe; color: #0369a1; min-height: 34px; padding: 5px 12px; font-size: 13px; border-radius: 8px; width: auto; }
    .btn-ok:hover { background: var(--primary); color: #fff; }
        .done-date {
      display: inline-block;
      background: #dcfce7;
      color: #166534;
      padding: 3px 5px;
      border-radius: 6px;
      font-size: 10px;
      font-weight: 700;
      white-space: nowrap;
      letter-spacing: -0.3px;
    }


  </style>
</head>
<body>

  <div id="toast">Thông báo</div>

  <!-- MÀN HÌNH CHỌN QUYỀN -->
  <div id="welcome-screen">
    <div class="welcome-card anim-up">
      <div class="app-icon">🔧</div>
      <h1>Sổ Tay Bảo Trì</h1>
      <p>Tra cứu thông số dao, lý lịch thiết bị & nhật ký sửa chữa</p>

      <div class="role-stack">
        <button type="button" class="btn-outline" onclick="enterApp(false)">👁️ Vào Xem Dữ Liệu</button>
        <button type="button" class="btn-primary" onclick="toggleAdminBox()">🔐 Quyền Admin</button>
      </div>

      <div id="admin-login-box" class="anim-up">
        <div class="field-group">
          <label for="admin-pass-input">Mật khẩu quản trị viên:</label>
          <input type="password" id="admin-pass-input" placeholder="Nhập mật khẩu" onkeyup="if(event.key==='Enter') verifyAdmin()">
        </div>
        <button type="button" class="btn-primary" style="margin-top: 10px;" onclick="verifyAdmin()">Xác nhận vào Admin</button>
        <p id="login-error" style="color: var(--danger); font-size: 13px; margin-top: 8px; display: none;">⚠️ Mật khẩu chưa đúng!</p>
      </div>
    </div>
  </div>

  <!-- GIAO DIỆN CHÍNH -->
  <div id="main-app">
       <header style="display: flex; justify-content: space-between; align-items: flex-start; gap: 10px;">
      <div style="min-width: 0; flex: 1;">
        <div style="display: flex; align-items: center; gap: 6px; flex-wrap: wrap;">
          <h2 style="font-size: 16px; white-space: nowrap;">Sổ Tay Bảo Trì</h2>
          <span id="role-badge" class="badge badge-guest">Chỉ xem</span>
        </div>
        <div class="sync-dot" id="db-status" style="margin-top: 4px; white-space: nowrap;">● Đang kết nối...</div>
      </div>

      <div style="display: flex; flex-direction: column; align-items: flex-end; gap: 6px; flex-shrink: 0;">
        <div style="display: flex; gap: 6px;">
          <button type="button" class="btn-outline btn-sm admin-only" onclick="openPassModal()">🔑 Đổi MK</button>
          <button type="button" class="btn-outline btn-sm" onclick="logout()">Thoát</button>
        </div>
        <div class="admin-only" style="display: none;">
          <div style="display: flex; gap: 6px;">
            <button type="button" class="btn-outline btn-sm" onclick="backupData()">💾 Sao lưu</button>
            <button type="button" class="btn-outline btn-sm" onclick="document.getElementById('restore-file').click()">📂 Khôi phục</button>
          </div>
          <input type="file" id="restore-file" accept=".json" style="display: none;" onchange="restoreData(event)">
        </div>
      </div>
    </header>

    <div class="container">
      <!-- TAB 1: THAY THẾ DAO -->
      <div id="tab-dao" class="tab-content active anim-tab">
        <div class="form-card admin-only">
          <div class="form-header" onclick="toggleForm('form-dao-body', this)">
            <h3>➕ Thêm thông tin thay dao</h3><span>▼</span>
          </div>
          <div id="form-dao-body" class="form-body">
            <div class="field-group"><label>Ngày thay</label><input type="date" id="dao-ngay"></div>
            <div class="field-group"><label>Dao gốc</label><input type="text" id="dao-goc" placeholder="Nhập mã hoặc tên dao gốc..."></div>
            <div class="field-group"><label>Dao thay thế</label><input type="text" id="dao-thay" placeholder="Nhập mã dao thay thế..."></div>
            <div class="field-group"><label>Ghi chú mô tả</label><input type="text" id="dao-ghichu" placeholder="Thông số kỹ thuật, lưu ý..."></div>
            <button type="button" class="btn-primary" onclick="addDao()">Lưu thông tin dao</button>
          </div>
        </div>
        <div class="search-box">
          <span>🔍</span>
          <input type="search" id="search-dao" placeholder="Tìm dao gốc, dao thay thế, ghi chú..." oninput="renderDao()">
        </div>
        <div id="list-dao" class="record-list"></div>
      </div>

      <!-- TAB 2: LÝ LỊCH THIẾT BỊ -->
      <div id="tab-lylich" class="tab-content anim-tab">
        <div class="form-card admin-only">
          <div class="form-header" onclick="toggleForm('form-ll-body', this)">
            <h3>➕ Cập nhật lý lịch thiết bị</h3><span>▼</span>
          </div>
          <div id="form-ll-body" class="form-body">
            <div class="field-group"><label>Mã thiết bị</label><input type="text" id="ll-ma" placeholder="VD: MAY-CAT-01"></div>
            <div class="field-group"><label>Tên linh kiện điều chỉnh</label><input type="text" id="ll-linhkien" placeholder="VD: Cảm biến, Bạc đạn..."></div>
            <div class="field-group"><label>Ngày điều chỉnh</label><input type="date" id="ll-ngay"></div>
            <div class="field-group"><label>Ghi chú</label><input type="text" id="ll-ghichu" placeholder="Nội dung đã căn chỉnh hoặc thay mới..."></div>
            <button type="button" class="btn-primary" onclick="addLyLich()">Lưu lý lịch thiết bị</button>
          </div>
        </div>
        <div class="search-box">
          <span>🔍</span>
          <input type="search" id="search-ll" placeholder="Tìm mã thiết bị, tên linh kiện..." oninput="renderLyLich()">
        </div>
        <div id="list-lylich" class="record-list"></div>
      </div>

      <!-- TAB 3: NHẬT KÝ BẢO TRÌ -->
      <div id="tab-nhatky" class="tab-content anim-tab">
        <div class="form-card admin-only">
          <div class="form-header" onclick="toggleForm('form-nk-body', this)">
            <h3>➕ Ghi kinh nghiệm sửa chữa</h3><span>▼</span>
          </div>
          <div id="form-nk-body" class="form-body">
            <div class="field-group"><label>Loại thiết bị</label><input type="text" id="nk-loai" placeholder="VD: Máy ép thủy lực / Biến tần"></div>
            <div class="field-group"><label>Hiện tượng lỗi</label><input type="text" id="nk-loi" placeholder="VD: Mất áp suất, báo lỗi OL2..."></div>
            <div class="field-group"><label>Cách khắc phục</label><textarea id="nk-khacphuc" rows="3" placeholder="Các bước kiểm tra và xử lý thành công..."></textarea></div>
            <button type="button" class="btn-primary" onclick="addNhatKy()">Lưu kinh nghiệm</button>
          </div>
        </div>
        <div class="search-box">
          <span>🔍</span>
          <input type="search" id="search-nk" placeholder="Tìm loại thiết bị, lỗi, cách khắc phục..." oninput="renderNhatKy()">
        </div>
        <div id="list-nhatky" class="record-list"></div>
      </div>
            <!-- TAB 4: TEST MẶT CẮT -->
      <div id="tab-matcat" class="tab-content anim-tab">
        <div class="form-card admin-only">
          <div class="form-header" onclick="toggleForm('form-mc-body', this)">
            <h3>➕ Thêm mã dao cần test</h3><span>▼</span>
          </div>
          <div id="form-mc-body" class="form-body">
            <div class="field-group"><label>Mã dao</label><input type="text" id="mc-madao" placeholder="Nhập mã dao cần test..."></div>
            <button type="button" class="btn-primary" onclick="addMatCat()">Thêm vào bảng test</button>
          </div>
        </div>
        <div class="search-box">
          <span>🔍</span>
          <input type="search" id="search-mc" placeholder="Tìm nhanh mã dao..." oninput="renderMatCat()">
        </div>
               <div id="list-matcat" class="cut-grid"></div>
      </div>
    </div>

    <!-- THANH TAB DƯỚI ĐÁY -->
    <nav class="bottom-nav">
      <button type="button" class="nav-item active" onclick="switchTab('tab-dao', this)"><span class="nav-icon">🔪</span><span>Thay Dao</span></button>
      <button type="button" class="nav-item" onclick="switchTab('tab-lylich', this)"><span class="nav-icon">⚙️</span><span>Lý Lịch Máy</span></button>
      <button type="button" class="nav-item" onclick="switchTab('tab-nhatky', this)"><span class="nav-icon">📓</span><span>Nhật Ký</span></button>
      <button type="button" class="nav-item" onclick="switchTab('tab-matcat', this)"><span class="nav-icon">📐</span><span>Mặt Cắt</span></button>
    </nav>
  </div>

  <!-- HỘP THOẠI ĐỔI MẬT KHẨU -->
  <div id="pass-modal" class="modal-overlay" onclick="if(event.target===this) closePassModal()">
    <div class="modal-sheet anim-up">
      <h3 style="margin-bottom: 12px; font-size: 17px;">Đổi Mật Khẩu Admin</h3>
      <div class="field-group" style="margin-bottom: 14px;">
        <label>Mật khẩu mới (tối thiểu 4 ký tự):</label>
        <input type="password" id="new-pass-input" placeholder="Nhập mật khẩu mới...">
      </div>
      <div style="display: flex; gap: 10px;">
        <button type="button" class="btn-outline" onclick="closePassModal()">Hủy</button>
        <button type="button" class="btn-primary" onclick="saveNewPassword()">Lưu mật khẩu</button>
      </div>
    </div>
  </div>
    <script>
    document.addEventListener('gesturestart', e => e.preventDefault());
    let lastTouch = 0;
    document.addEventListener('touchend', e => {
      const now = Date.now();
      if (now - lastTouch <= 300) e.preventDefault();
      lastTouch = now;
    }, false);

    const DB_URL = "https://data-80dc8-default-rtdb.firebaseio.com";
    let isAdmin = false, currentAdminPass = "admin123";
    let dataDao = {}, dataLyLich = {}, dataNhatKy = {}, dataMatCat = {};

    const today = new Date().toISOString().split('T')[0];
    document.getElementById('dao-ngay').value = today;
    document.getElementById('ll-ngay').value = today;

    function showToast(msg) {
      const t = document.getElementById('toast');
      t.textContent = msg; t.classList.add('show');
      setTimeout(() => t.classList.remove('show'), 2500);
    }

    async function loadAllData() {
      const statusEl = document.getElementById('db-status');
      try {
        const res = await fetch(`${DB_URL}/.json?t=${Date.now()}`);
        if (!res.ok) throw new Error("HTTP " + res.status);
        const all = (await res.json()) || {};
        if (all.baotri_config && all.baotri_config.adminPassword) {
          currentAdminPass = all.baotri_config.adminPassword;
        }
        dataDao = all.baotri_dao || {};
        dataLyLich = all.baotri_lylich || {};
        dataNhatKy = all.baotri_nhatky || {};
        dataMatCat = all.baotri_matcat || {};

        statusEl.textContent = "● Đã kết nối trực tuyến";
        statusEl.style.color = "var(--success)";
        renderDao(); renderLyLich(); renderNhatKy(); renderMatCat();
      } catch (err) {
        statusEl.textContent = "● Lỗi kết nối: " + err.message;
        statusEl.style.color = "var(--danger)";
      }
    }

    loadAllData();
    setInterval(loadAllData, 10000);

    function toggleAdminBox() {
      const box = document.getElementById('admin-login-box');
      box.style.display = box.style.display === 'block' ? 'none' : 'block';
      if (box.style.display === 'block') document.getElementById('admin-pass-input').focus();
    }

    function verifyAdmin() {
      if (document.getElementById('admin-pass-input').value === currentAdminPass) {
        document.getElementById('login-error').style.display = 'none';
        enterApp(true);
      } else {
        document.getElementById('login-error').style.display = 'block';
      }
    }

        function enterApp(adminMode) {
      isAdmin = adminMode;
      document.getElementById('welcome-screen').style.display = 'none';
      document.getElementById('main-app').style.display = 'block';

      const badge = document.getElementById('role-badge');
      badge.textContent = isAdmin ? "Admin" : "Chỉ xem";
      badge.className = isAdmin ? "badge badge-admin" : "badge badge-guest";

      // Bật/tắt toàn bộ nút và khung nhập liệu Admin trên cả 4 tab
      document.querySelectorAll('.admin-only').forEach(el => {
        if (isAdmin) {
          el.style.display = (el.tagName === 'BUTTON') ? 'inline-flex' : 'block';
        } else {
          el.style.display = 'none';
        }
      });

      // Tự động mở sẵn thân form nhập liệu bên trong các khung Admin
      if (isAdmin) {
        document.querySelectorAll('.form-body').forEach(b => b.style.display = 'flex');
      }

      loadAllData();
    }


    function logout() {
      isAdmin = false;
      document.getElementById('admin-pass-input').value = '';
      document.getElementById('main-app').style.display = 'none';
      document.getElementById('welcome-screen').style.display = 'flex';
    }

    function toggleForm(id, el) {
      const b = document.getElementById(id), s = el.querySelector('span');
      const hide = b.style.display === 'none';
      b.style.display = hide ? 'flex' : 'none'; s.textContent = hide ? '▼' : '▶';
    }

    function openPassModal() { document.getElementById('pass-modal').style.display = 'flex'; }
    function closePassModal() { document.getElementById('pass-modal').style.display = 'none'; }

    async function saveNewPassword() {
      const p = document.getElementById('new-pass-input').value.trim();
      if (p.length < 4) return showToast("Mật khẩu tối thiểu 4 ký tự!");
      try {
        await fetch(`${DB_URL}/baotri_config/adminPassword.json`, { method: 'PUT', body: JSON.stringify(p) });
        currentAdminPass = p;
        document.getElementById('new-pass-input').value = '';
        closePassModal();
        showToast("Đã đổi mật khẩu thành công!");
      } catch (e) { showToast("Lỗi đổi mật khẩu!"); }
    }

    function switchTab(id, btn) {
      document.querySelectorAll('.nav-item, .tab-content').forEach(e => e.classList.remove('active'));
      btn.classList.add('active'); document.getElementById(id).classList.add('active');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    async function deleteRecord(path, id) {
      if (!isAdmin || !confirm("Xóa mục dữ liệu này?")) return;
      try {
        await fetch(`${DB_URL}/${path}/${id}.json`, { method: 'DELETE' });
        showToast("Đã xóa!"); loadAllData();
      } catch (e) { showToast("Lỗi khi xóa!"); }
    }
    // TAB 1: THAY THẾ DAO
    async function addDao() {
      const ngay = document.getElementById('dao-ngay').value;
      const goc = document.getElementById('dao-goc').value.trim();
      const thay = document.getElementById('dao-thay').value.trim();
      const ghichu = document.getElementById('dao-ghichu').value.trim();
      if (!goc || !thay) return showToast("Nhập đủ Dao gốc và Dao thay thế!");
      showToast("Đang lưu...");
      try {
        const res = await fetch(`${DB_URL}/baotri_dao.json`, { method: 'POST', body: JSON.stringify({ ngay, goc, thay, ghichu }) });
        if (!res.ok) throw new Error();
        document.getElementById('dao-goc').value = '';
        document.getElementById('dao-thay').value = '';
        document.getElementById('dao-ghichu').value = '';
        showToast("Đã lưu thông tin dao!"); loadAllData();
      } catch (e) { showToast("Lỗi lưu dữ liệu!"); }
    }

    function renderDao() {
      const q = document.getElementById('search-dao').value.toLowerCase();
      const list = document.getElementById('list-dao');
      list.innerHTML = ''; let count = 0;
      Object.entries(dataDao).reverse().forEach(([id, item]) => {
        if (`${item.ngay} ${item.goc} ${item.thay} ${item.ghichu}`.toLowerCase().includes(q)) {
          count++;
          list.innerHTML += `<div class="item-card">
            <div class="item-top"><span class="item-date">📅 ${item.ngay || ''}</span>
            ${isAdmin ? `<button type="button" class="btn-danger" onclick="deleteRecord('baotri_dao','${id}')">Xóa</button>` : ''}</div>
            <div class="item-row"><span class="item-label">Dao gốc:</span> <strong>${item.goc}</strong></div>
            <div class="item-row"><span class="item-label">Thay thế:</span> <strong style="color:var(--primary)">${item.thay}</strong></div>
            ${item.ghichu ? `<div class="item-note">📝 ${item.ghichu}</div>` : ''}
          </div>`;
        }
      });
      if (!count) list.innerHTML = `<div class="empty-state">Chưa có dữ liệu thay thế dao.</div>`;
    }

    // TAB 2: LÝ LỊCH THIẾT BỊ
    async function addLyLich() {
      const ma = document.getElementById('ll-ma').value.trim();
      const linhkien = document.getElementById('ll-linhkien').value.trim();
      const ngay = document.getElementById('ll-ngay').value;
      const ghichu = document.getElementById('ll-ghichu').value.trim();
      if (!ma || !linhkien) return showToast("Nhập đủ Mã thiết bị và Linh kiện!");
      showToast("Đang lưu...");
      try {
        const res = await fetch(`${DB_URL}/baotri_lylich.json`, { method: 'POST', body: JSON.stringify({ ma, linhkien, ngay, ghichu }) });
        if (!res.ok) throw new Error();
        document.getElementById('ll-ma').value = '';
        document.getElementById('ll-linhkien').value = '';
        document.getElementById('ll-ghichu').value = '';
        showToast("Đã lưu lý lịch thiết bị!"); loadAllData();
      } catch (e) { showToast("Lỗi lưu dữ liệu!"); }
    }

    function renderLyLich() {
      const q = document.getElementById('search-ll').value.toLowerCase();
      const list = document.getElementById('list-lylich');
      list.innerHTML = ''; let count = 0;
      Object.entries(dataLyLich).reverse().forEach(([id, item]) => {
        if (`${item.ma} ${item.linhkien} ${item.ngay} ${item.ghichu}`.toLowerCase().includes(q)) {
          count++;
          list.innerHTML += `<div class="item-card">
            <div class="item-top"><span style="font-weight:700;color:var(--primary)">⚙️ ${item.ma}</span>
            <div style="display:flex;gap:6px;align-items:center"><span class="item-date">${item.ngay || ''}</span>
            ${isAdmin ? `<button type="button" class="btn-danger" onclick="deleteRecord('baotri_lylich','${id}')">Xóa</button>` : ''}</div></div>
            <div class="item-row"><span class="item-label">Linh kiện:</span> <strong>${item.linhkien}</strong></div>
            ${item.ghichu ? `<div class="item-note">📝 ${item.ghichu}</div>` : ''}
          </div>`;
        }
      });
      if (!count) list.innerHTML = `<div class="empty-state">Chưa có lý lịch thiết bị.</div>`;
    }

    // TAB 3: NHẬT KÝ BẢO TRÌ
    async function addNhatKy() {
      const loai = document.getElementById('nk-loai').value.trim();
      const loi = document.getElementById('nk-loi').value.trim();
      const khacphuc = document.getElementById('nk-khacphuc').value.trim();
      if (!loai || !loi || !khacphuc) return showToast("Vui lòng điền đủ thông tin!");
      showToast("Đang lưu...");
      try {
        const res = await fetch(`${DB_URL}/baotri_nhatky.json`, { method: 'POST', body: JSON.stringify({ loai, loi, khacphuc }) });
        if (!res.ok) throw new Error();
        document.getElementById('nk-loai').value = '';
        document.getElementById('nk-loi').value = '';
        document.getElementById('nk-khacphuc').value = '';
        showToast("Đã lưu kinh nghiệm!"); loadAllData();
      } catch (e) { showToast("Lỗi lưu dữ liệu!"); }
    }

    function renderNhatKy() {
      const q = document.getElementById('search-nk').value.toLowerCase();
      const list = document.getElementById('list-nhatky');
      list.innerHTML = ''; let count = 0;
      Object.entries(dataNhatKy).reverse().forEach(([id, item]) => {
        if (`${item.loai} ${item.loi} ${item.khacphuc}`.toLowerCase().includes(q)) {
          count++;
          list.innerHTML += `<div class="item-card">
            <div class="item-top"><span style="font-weight:700">🏭 ${item.loai}</span>
            ${isAdmin ? `<button type="button" class="btn-danger" onclick="deleteRecord('baotri_nhatky','${id}')">Xóa</button>` : ''}</div>
            <div class="item-row" style="color:var(--danger);font-weight:600">⚠️ Lỗi: ${item.loi}</div>
            <div class="item-note"><strong style="color:var(--success)">✅ Khắc phục:</strong>\n${item.khacphuc}</div>
          </div>`;
        }
      });
      if (!count) list.innerHTML = `<div class="empty-state">Chưa có kinh nghiệm sửa chữa.</div>`;
    }
        // TAB 4: TEST MẶT CẮT
    async function addMatCat() {
      const madao = document.getElementById('mc-madao').value.trim();
      if (!madao) return showToast("Vui lòng nhập mã dao!");
      showToast("Đang thêm...");
      try {
        const res = await fetch(`${DB_URL}/baotri_matcat.json`, {
          method: 'POST', body: JSON.stringify({ madao, laymau: "", matcat: "" })
        });
        if (!res.ok) throw new Error();
        document.getElementById('mc-madao').value = '';
        showToast("Đã thêm mã dao!"); loadAllData();
      } catch (e) { showToast("Lỗi thêm dữ liệu!"); }
    }

    async function confirmMatCat(id, field) {
      const now = new Date();
      const dateStr = `${String(now.getDate()).padStart(2,'0')}/${String(now.getMonth()+1).padStart(2,'0')}/${now.getFullYear()}`;
      showToast("Đang xác nhận...");
      try {
        const res = await fetch(`${DB_URL}/baotri_matcat/${id}/${field}.json`, {
          method: 'PUT', body: JSON.stringify(dateStr)
        });
        if (!res.ok) throw new Error();
        showToast("Đã ghi nhận ngày: " + dateStr); loadAllData();
      } catch (e) { showToast("Lỗi xác nhận!"); }
    }

    function deleteMatCat(id, madao) {
      if (!isAdmin) return;
      if (confirm(`⚠️ CẢNH BÁO: Bạn có chắc chắn muốn xóa mã dao "${madao}" khỏi bảng Test Mặt Cắt không?`)) {
        deleteRecord('baotri_matcat', id);
      }
    }

       function renderMatCat() {
      const q = document.getElementById('search-mc').value.toLowerCase();
      const box = document.getElementById('list-matcat');
      const rowClass = isAdmin ? 'cut-row is-admin' : 'cut-row';
      
      let html = `<div class="${rowClass} cut-head">
        <div class="cut-cell col-code" style="color:#334155;font-size:12px;">Mã dao</div>
        <div class="cut-cell">Lấy mẫu</div>
        <div class="cut-cell">Mặt cắt</div>
        ${isAdmin ? `<div class="cut-cell">Xóa</div>` : ''}
      </div>`;

      let count = 0;
      Object.entries(dataMatCat).reverse().forEach(([id, item]) => {
        if (`${item.madao} ${item.laymau} ${item.matcat}`.toLowerCase().includes(q)) {
          count++;
          const colLayMau = item.laymau
            ? `<span class="done-date">✔ ${item.laymau}</span>`
            : `<button type="button" class="btn-ok" onclick="confirmMatCat('${id}','laymau')">OK</button>`;
          const colMatCat = item.matcat
            ? `<span class="done-date">✔ ${item.matcat}</span>`
            : `<button type="button" class="btn-ok" onclick="confirmMatCat('${id}','matcat')">OK</button>`;
          const colXoa = isAdmin
            ? `<div class="cut-cell"><button type="button" class="btn-danger" onclick="deleteMatCat('${id}','${item.madao.replace(/'/g, "\\'")}')">Xóa</button></div>`
            : '';

          html += `<div class="${rowClass}">
            <div class="cut-cell col-code">${item.madao}</div>
            <div class="cut-cell">${colLayMau}</div>
            <div class="cut-cell">${colMatCat}</div>
            ${colXoa}
          </div>`;
        }
      });

      if (!count) {
        html += `<div style="text-align:center;color:var(--muted);padding:24px 12px;">Chưa có mã dao nào trong danh sách test.</div>`;
      }
      box.innerHTML = html;
    }
    // Tải file sao lưu toàn bộ dữ liệu về máy
    async function backupData() {
      showToast("Đang tạo file sao lưu...");
      try {
        const res = await fetch(`${DB_URL}/.json?t=${Date.now()}`);
        if (!res.ok) throw new Error();
        const data = await res.json();
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const now = new Date();
        const dateStr = `${String(now.getDate()).padStart(2,'0')}-${String(now.getMonth()+1).padStart(2,'0')}-${now.getFullYear()}`;
        
        const a = document.createElement("a");
        a.href = url;
        a.download = `SaoLuu_BaoTri_${dateStr}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        showToast("Đã tải file sao lưu về máy!");
      } catch (e) {
        showToast("Lỗi khi tạo file sao lưu!");
      }
    }
    // Khôi phục dữ liệu từ file sao lưu .json lên Firebase
    function restoreData(event) {
      const file = event.target.files[0];
      if (!file) return;
      if (!confirm("⚠️ CẢNH BÁO: Toàn bộ dữ liệu hiện tại sẽ được thay thế bằng dữ liệu trong file sao lưu này. Bạn có chắc chắn muốn khôi phục không?")) {
        event.target.value = '';
        return;
      }
      const reader = new FileReader();
      reader.onload = async function(e) {
        try {
          const parsedData = JSON.parse(e.target.result);
          showToast("Đang khôi phục dữ liệu...");
          const res = await fetch(`${DB_URL}/.json`, {
            method: 'PUT',
            body: JSON.stringify(parsedData)
          });
          if (!res.ok) throw new Error();
          showToast("Khôi phục dữ liệu thành công!");
          loadAllData();
        } catch (err) {
          showToast("File sao lưu không hợp lệ hoặc lỗi mạng!");
        }
        event.target.value = '';
      };
      reader.readAsText(file);
    }


  </script>
</body>
</html>

