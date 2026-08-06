// =========================================================================
// 1. CẤU HÌNH LIÊN KẾT ĐÁM MÂY GOOGLE SHEETS (DÙNG CỔNG JSONP)
// =========================================================================
// Vui lòng dán mã URL ứng dụng web (Web App) nhận được từ Google Apps Script vào đây:
const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbyiWCWZDG6S3OOjMlHJ3yes-UuEvsz--rJnx2AJflPtdmz61QdhlKFNRpbWXXNdUv7dUQ/exec';

// =========================================================================
// 2. KHỞI TẠO HỆ THỐNG LƯU TRỮ & DỮ LIỆU MẪU BAN ĐẦU
// =========================================================================
let monthlyData = JSON.parse(localStorage.getItem('monthlyAttendanceData')) || {};

function getOrCreateCurrentMonthData(year, month) {
    let key = `${year}-${String(month).padStart(2, '0')}`;
    
    if (!monthlyData[key]) {
        monthlyData[key] = {
            year: year,
            month: month,
            employees: [
                { id: "M24031501", name: "Tuấn", days: {} },
                { id: "M25111801", name: "Trâm", days: {} },
                { id: "M24061202", name: "Huy", days: {} }
            ]
        };
        
        if (year === 2026 && month === 7) {
            let emps = monthlyData[key].employees;
            for(let d = 1; d <= 25; d++) {
                let dateStr = `2026-07-${String(d).padStart(2, '0')}`;
                let dayOfWeek = new Date(dateStr).getDay(); 
                
                if (dayOfWeek === 0) {
                    emps[d] = 0; emps[d] = 0; emps[d] = 0;
                } else {
                    emps[d] = (d === 15) ? 9 : (d === 4 || d === 8 || d === 25) ? 12 : 15;
                    emps[d] = (d === 10 || d === 15) ? 10 : 12;
                    emps[d] = (d === 4 || d === 8 || d === 10 || d === 15) ? 15 : 12;
                    
                    if(d === 16 || d === 25) emps[d] = "PN";
                    if(d === 3 || d === 9 || d === 17) emps[d] = "KL";
                }
            }
        }
        saveToLocalStorage();
    }
    return monthlyData[key];
}

function saveToLocalStorage() {
    localStorage.setItem('monthlyAttendanceData', JSON.stringify(monthlyData));
}

let activeData = { year: 2026, month: 7, employees: [] };

// =========================================================================
// 3. XỬ LÝ KHỞI ĐỘNG TRANG & ĐỒNG HỒ THỜI GIAN THỰC CỠ LỚN
// =========================================================================
window.onload = function() {
    let today = new Date();
    let todayStr = today.toISOString().split('T');
    
    document.getElementById('workDate').value = todayStr;
    
    let btnContainer = document.querySelector('.add-emp-row');
    let exportBtn = document.createElement('button');
    exportBtn.innerHTML = "🟢 Xuất Lên Google Sheets";
    exportBtn.style.backgroundColor = "#0f9d58";
    exportBtn.style.marginLeft = "10px";
    exportBtn.onclick = exportToGoogleSheetsFormat;
    btnContainer.appendChild(exportBtn);

    updateActiveMonth(todayStr);
    initLiveClock(); 
};

function initLiveClock() {
    setInterval(() => {
        let now = new Date();
        
        // Trích xuất chính xác Giờ:Phút:Giây bằng cách cắt chuỗi, loại bỏ hoàn toàn chữ múi giờ quốc tế
        let hours = String(now.getHours()).padStart(2, '0');
        let minutes = String(now.getMinutes()).padStart(2, '0');
        let seconds = String(now.getSeconds()).padStart(2, '0');
        let cleanTimeStr = `${hours}:${minutes}:${seconds}`;
        
        let dayStr = String(now.getDate()).padStart(2, '0');
        let monthStr = String(now.getMonth() + 1).padStart(2, '0');
        
        let clockEl = document.getElementById('liveClockDisplay');
        let dateEl = document.getElementById('liveDateDisplay');
        
        if (clockEl) clockEl.innerText = cleanTimeStr; // Chỉ hiện Giờ:Phút:Giây sạch sẽ
        if (dateEl) dateEl.innerText = `${dayStr}/${monthStr}/${now.getFullYear()}`;
    }, 1000);
}


function handleDateChange(value) {
    if(!value) return;
    updateActiveMonth(value);
}

function updateActiveMonth(dateString) {
    let d = new Date(dateString);
    let year = d.getFullYear();
    let month = d.getMonth() + 1;
    
    document.getElementById('lblMonth').innerText = String(month).padStart(2, '0');
    document.getElementById('lblYear').innerText = year;
    
    activeData = getOrCreateCurrentMonthData(year, month);
    renderTable(true); 
}

function daysInMonth(month, year) {
    return new Date(year, month, 0).getDate();
}

function getDayName(day, month, year) {
    let d = new Date(year, month - 1, day);
    let dayNum = d.getDay();
    if (dayNum === 0) return "CN";
    return "T" + (dayNum + 1);
}
// =========================================================================
// 4. QUẢN LÝ NHÂN VIÊN & CƠ CHẾ NHẬP LIỆU CHỐNG LAG GÕ PHÍM
// =========================================================================
function addEmployee() {
    let name = document.getElementById('newEmpName').value.trim();
    let id = document.getElementById('newEmpId').value.trim();
    if(!name || !id) {
        alert("Vui lòng nhập đầy đủ Tên và Mã nhân viên!");
        return;
    }
    activeData.employees.push({ id: id, name: name, days: {} });
    document.getElementById('newEmpName').value = "";
    document.getElementById('newEmpId').value = "";
    saveToLocalStorage();
    renderTable(true);
}

function deleteEmployee(index) {
    if(confirm("Bạn có chắc chắn muốn xóa nhân viên này?")) {
        activeData.employees.splice(index, 1);
        saveToLocalStorage();
        renderTable(true);
    }
}

function updateHours(empIndex, value) {
    let selectedDate = document.getElementById('workDate').value;
    if(!selectedDate) return;
    
    let dayNum = new Date(selectedDate).getDate();
    let formattedVal = value.trim().toUpperCase();
    
    if(isNaN(formattedVal) || formattedVal === "") {
        activeData.employees[empIndex].days[dayNum] = formattedVal;
    } else {
        activeData.employees[empIndex].days[dayNum] = parseFloat(formattedVal);
    }
    saveToLocalStorage();
    renderTable(false); 
}

function getStatusClass(val) {
    if (val === "PN") return "bg-pn";
    if (val === "KL") return "bg-kl";
    if (val === "KP") return "bg-kp";
    return "";
}

function calculateRowData(hours, dayOfWeekStr) {
    let hc = 0, tc15 = 0, tc185 = 0, cn = 0;
    if (typeof hours === 'number' && !isNaN(hours)) {
        if (dayOfWeekStr === "CN") {
            cn = hours;
        } else {
            hc = Math.min(hours, 8); 
            if (hours > 8) {
                let otHours = hours - 8;
                tc15 = Math.min(otHours, 4);
                if (otHours > 4) {
                    tc185 = otHours - 4;
                }
            }
        }
    }
    return { hc, tc15, tc185, cn };
}

// =========================================================================
// 5. XỬ LÝ ĐỒ HỌA VÀ HIỂN THỊ LƯỚI BẢNG THỐNG KÊ EXCEL
// =========================================================================
function renderTable(shouldRenderInputs = true) {
    let selectedDateStr = document.getElementById('workDate').value;
    if(!selectedDateStr) return;
    
    let currentDayNum = new Date(selectedDateStr).getDate();
    let totalDays = daysInMonth(activeData.month, activeData.year);
    
    if (shouldRenderInputs) {
        let empInputsHtml = "";
        activeData.employees.forEach((emp, index) => {
            let currentVal = emp.days[currentDayNum] !== undefined ? emp.days[currentDayNum] : "";
            empInputsHtml += `
                <div class="emp-row">
                    <span class="emp-name-span">${emp.name} (${emp.id}):</span>
                    <input type="text" style="width: 60px;" value="${currentVal}" placeholder="Giờ" oninput="updateHours(${index}, this.value)">
                    <button type="button" class="btn-delete" onclick="deleteEmployee(${index})">Xóa</button>
                </div>
            `;
        });
        document.getElementById('employeeInputs').innerHTML = empInputsHtml;
    }

    let table = document.getElementById('attendanceTable');
    table.innerHTML = "";
    
    let strDay = String(currentDayNum).padStart(2, '0');
    let strMonth = String(activeData.month).padStart(2, '0');
    let vnDateDisplay = `${strDay}/${strMonth}/${activeData.year}`;
    
    let headerRow1 = `<tr class="bg-header-gray">
        <th rowspan="2" class="font-bold">Nhân viên</th>
        <th class="font-bold">Ngày</th>`;
    for(let d = 1; d <= totalDays; d++) {
        headerRow1 += `<th class="${d === currentDayNum ? 'bg-current-day' : ''}">${String(d).padStart(2, '0')}</th>`;
    }
    headerRow1 += `<th rowspan="2" style="min-width:120px;" class="col-tongket-header">${vnDateDisplay}</th></tr>`;
    
    let headerRow2 = `<tr class="bg-header-gray">
        <th class="font-bold">Thứ</th>`;
    for(let d = 1; d <= totalDays; d++) {
        let dayName = getDayName(d, activeData.month, activeData.year);
        let isSunday = dayName === "CN";
        headerRow2 += `<th class="${isSunday ? 'bg-sunday' : ''} ${d === currentDayNum ? 'bg-current-day' : ''}">${dayName}</th>`;
    }
    headerRow2 += `</tr>`;
    table.innerHTML += headerRow1 + headerRow2;

    activeData.employees.forEach((emp) => {
        let totalDaysWorked = 0;
        let totalHC = 0, totalTC15 = 0, totalTC185 = 0, totalCN = 0;
        
        let rowGio = `<tr class="row-gio emp-block-start"><td rowspan="5" class="font-bold text-left emp-block-side" style="background-color: #ffffff; min-width:110px;">${emp.name}<br><small>${emp.id}</small></td><td class="bg-header-gray">Giờ</td>`;
        let rowHC  = `<tr class="row-hc"><td class="bg-header-gray">HC</td>`;
        let row15  = `<tr class="row-tc15"><td class="bg-header-gray">TC 1.5</td>`;
        let row185 = `<tr class="row-tc185"><td class="bg-header-gray">TC 1.85</td>`;
        let rowCN  = `<tr class="row-cn emp-block-end"><td class="bg-header-gray">CN</td>`;
        
        for(let d = 1; d <= totalDays; d++) {
            let dayName = getDayName(d, activeData.month, activeData.year);
            let isSunday = dayName === "CN";
            
            let cellClass = "";
            if (d === currentDayNum) cellClass = 'bg-current-day';
            let val = emp.days[d];
            let displayVal = (val !== undefined) ? val : "";
            let statusClass = getStatusClass(val);
            let calc = calculateRowData(val, dayName);
            
            if (typeof val === 'number' && val > 0) totalDaysWorked++;
            totalHC += calc.hc;
            totalTC15 += calc.tc15;
            totalTC185 += calc.tc185;
            totalCN += calc.cn;
            
            rowGio += `<td class="${cellClass || (isSunday ? 'bg-sunday' : '')} ${statusClass}">${displayVal}</td>`;
            rowHC  += `<td class="${cellClass || (isSunday ? 'bg-sunday-sub' : '')} ${statusClass}">${calc.hc || (statusClass ? val : 0)}</td>`;
            row15  += `<td class="${cellClass || (isSunday ? 'bg-sunday-sub' : '')}">${calc.tc15 || 0}</td>`;
            row185 += `<td class="${cellClass || (isSunday ? 'bg-sunday-sub' : '')}">${calc.tc185 || 0}</td>`;
            rowCN  += `<td class="${cellClass || (isSunday ? 'bg-sunday-sub' : '')}">${calc.cn || 0}</td>`;
        }
        
        let calculatedDaysCount = totalHC / 8;
        let progressPercent = Math.min((totalDaysWorked / 26) * 100, 100);
        
        rowGio += `<td class="text-left cell-tongket-data emp-block-side"><div class="progress-bar-container"><div class="progress-bar" style="width: ${progressPercent}%"></div></div></td></tr>`;
        rowHC  += `<td class="text-left cell-tongket-data">${calculatedDaysCount.toFixed(2)} Ngày</td></tr>`;
        row15  += `<td class="text-left cell-tongket-data">${totalTC15} Tiếng</td></tr>`;
        row185 += `<td class="text-left cell-tongket-data">${totalTC185} Tiếng</td></tr>`;
        rowCN  += `<td class="text-left cell-tongket-data emp-block-side">${totalCN} Tiếng</td></tr>`;
        
        table.innerHTML += rowGio + rowHC + row15 + row185 + rowCN;
    });
}

// =========================================================================
// 6. ĐỒNG BỘ DỮ LIỆU ĐẨY LÊN ĐÁM MÂY GOOGLE SHEETS TRỰC TUYẾN (JSONP TRIỆT ĐỂ)
// =========================================================================
function exportToGoogleSheetsFormat() {
    if (GOOGLE_SCRIPT_URL === 'VUI_LÒNG_DÁN_LINK_URL_APPS_SCRIPT_VÀO_ĐÂY' || !GOOGLE_SCRIPT_URL) {
        alert("Bạn ơi, bạn chưa cấu hình link Google Apps Script ở đầu file script.js!");
        return;
    }

    let btn = document.querySelector('.add-emp-row button:last-child');
    let originalText = btn.innerHTML;
    btn.innerHTML = "⏳ Đang đồng bộ...";
    btn.disabled = true;

    let encodedData = encodeURIComponent(JSON.stringify(activeData));
    let jsonpScript = document.createElement('script');
    
    jsonpScript.src = GOOGLE_SCRIPT_URL + "?callback=googleSheetsCallback&jsonData=" + encodedData;
    
    window.googleSheetsCallback = function(response) {
        if (response && response.status === "success") {
            alert("🎉 Tuyệt vời! Đã đồng bộ cấu trúc và cập nhật bảng tính lên Google Sheets thành công!");
        } else {
            alert("❌ Google Sheets tiếp nhận nhưng gặp lỗi: " + (response ? response.message : "Không rõ"));
        }
        btn.innerHTML = originalText;
        btn.disabled = false;
        document.body.removeChild(jsonpScript); 
    };

    jsonpScript.onerror = function() {
        alert("❌ Lỗi mạng hoặc link URL Google Script cấu hình sai/chưa chọn quyền 'Bất kỳ ai'.");
        btn.innerHTML = originalText;
        btn.disabled = false;
        try { document.body.removeChild(jsonpScript); } catch(e){}
    };

    document.body.appendChild(jsonpScript);
}
