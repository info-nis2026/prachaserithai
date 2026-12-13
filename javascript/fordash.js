document.addEventListener("DOMContentLoaded", () => {

    // ดึงข้อมูลผู้ใช้จาก LocalStorage
    const currentUser = JSON.parse(
        localStorage.getItem("currentUser") || "null"
    );

    // ตรวจสอบ Session
    if (!currentUser) {
        window.location.replace("/");
        return;
    }

    // แสดงชื่อผู้ลงมติ
    document.getElementById("profileName").textContent =
        currentUser.name || "-";

    // แสดงตำแหน่ง หากว่างให้แสดงประชาชน
    document.getElementById("profilePosition").textContent =
        currentUser.position && currentUser.position.trim() !== ""
            ? currentUser.position
            : "ประชาชน";

    // Logout
    document.getElementById("logout").addEventListener("click", (event) => {
        event.preventDefault();

        if (confirm("คุณต้องการออกจากระบบใช่หรือไม่?")) {
            localStorage.removeItem("currentUser");
            window.location.replace("/");
        }
    });

});