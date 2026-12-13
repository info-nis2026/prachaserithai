const API_URL =
    "https://script.google.com/macros/s/AKfycbyREPTipQ4XDZ3wNRh48U0AwbPXiFv5L0r-aoxsHLU0C5AbhtX5EZYlqP30AvD7ZY0u4Q/exec";

const nameSelect = document.getElementById("name");
const userIdInput = document.getElementById("user_id");
const loginForm = document.getElementById("loginForm");
const loginMessage = document.getElementById("loginMessage");
const nextButton = document.getElementById("nextButton");

let userData = [];

// โหลดรายชื่อผู้ใช้งานจาก Google Apps Script
async function loadUsers() {
    try {
        nameSelect.disabled = true;
        nextButton.disabled = true;

        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("ไม่สามารถเชื่อมต่อ API ได้");
        }

        const result = await response.json();

        if (!result.success || !Array.isArray(result.data)) {
            throw new Error("รูปแบบข้อมูลไม่ถูกต้อง");
        }

        userData = result.data;

        // เรียงและแสดงรายชื่อ
        userData.forEach(user => {
            if (!user.name || !user.user_id) return;

            const option = document.createElement("option");
            option.value = user.name;
            option.textContent = user.name;

            nameSelect.appendChild(option);
        });

        nameSelect.disabled = false;
        nextButton.disabled = false;

    } catch (error) {
        console.error(error);

        loginMessage.textContent =
            "ไม่สามารถโหลดรายชื่อได้ กรุณาลองใหม่อีกครั้ง";

        loginMessage.style.color = "red";
    }
}

// ตรวจสอบข้อมูลเมื่อกดถัดไป
loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    loginMessage.textContent = "";

    const selectedName = nameSelect.value.trim();
    const enteredUserId = userIdInput.value.trim();

    if (!selectedName || !enteredUserId) {
        showError("กรุณากรอกข้อมูลให้ครบถ้วน");
        return;
    }

    // ค้นหาผู้ใช้งานที่ชื่อและ Discord ID ตรงกัน
    const user = userData.find(item =>
        item.name === selectedName &&
        item.user_id.trim().toLowerCase() ===
        enteredUserId.toLowerCase()
    );

    if (!user) {
        showError("ชื่อหรือ Discord ID ไม่ถูกต้อง กรุณาตรวจสอบอีกครั้ง");
        return;
    }

    // บันทึกข้อมูลผู้ใช้ทั้งหมด
    localStorage.setItem(
        "currentUser",
        JSON.stringify(user)
    );

    // ไปยัง Dashboard
    window.location.href = "/dashboard/index.html";
});

// แสดงข้อความแจ้งเตือน
function showError(message) {
    loginMessage.textContent = message;
    loginMessage.style.color = "#dc3545";
}

// ล้างข้อความแจ้งเตือนเมื่อแก้ไขข้อมูล
nameSelect.addEventListener("change", () => {
    loginMessage.textContent = "";
});

userIdInput.addEventListener("input", () => {
    loginMessage.textContent = "";
});

// เริ่มต้นระบบ
loadUsers();