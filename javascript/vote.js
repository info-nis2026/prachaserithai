
document.addEventListener("DOMContentLoaded", async () => {

    const API_URL = "https://script.google.com/macros/s/AKfycbwYRlDYxk66SbvQLoLYgtP3tljbis0LQYZ9sVN0C8zY0K2LnMDsyC5ntvaQz8tyVe9g/exec";

    const motions = [
        {
            id: 1,
            name: "นายณเดช ราชรักษ์",
            image: "/image/carbinet1/nadech.png",
            description: "นายกรัฐมนตรี รัฐมนตรีว่าการกระทรวงเศรษฐกิจ รัฐมนตรีว่าการกระทรวงแรงงาน และรัฐมนตรีช่วยว่าการกระทรวงการอุดมศึกษา วิทยาศาสตร์ วิจัยและนวัตกรรม"
        },
        {
            id: 2,
            name: "ผู้ช่วยศาสตราจารย์ณัฐชนน จิระบูรพา",
            image: "/image/carbinet1/nutthachon.png",
            description: "รองนายกรัฐมนตรี และรัฐมนตรีว่าการกระทรวงการอุดมศึกษา วิทยาศาสตร์ วิจัยและนวัตกรรม"
        },
        {
            id: 3,
            name: "นายพงศ์พิสุทธิ์ เครืองาม",
            image: "/image/carbinet1/phongphisuth.png",
            description: "รองนายกรัฐมนตรี และรัฐมนตรีว่าการกระทรวงมหาดไทย"
        },
        {
            id: 4,
            name: "นางสาวแพทองธาร คลังสี",
            image: "/image/carbinet1/paethongthan.png",
            description: "รัฐมนตรีประจำสำนักนายกรัฐมนตรี และรัฐมนตรีว่าการกระทรวงดิจิทัลเพื่อเศรษฐกิจและสังคม"
        },
        {
            id: 5,
            name: "นายธนกฤต ไก่ลิกวัฒนา",
            image: "/image/carbinet1/thanakrit.png",
            description: "รัฐมนตรีประจำสำนักนายกรัฐมนตรี"
        },
        {
            id: 6,
            name: "นางสาวมาริน พาณิชวัฒนาสกุล",
            image: "/image/carbinet1/marin.png",
            description: "รัฐมนตรีช่วยว่าการกระทรวงดิจิทัลเพื่อเศรษฐกิจและสังคม"
        },
        {
            id: 7,
            name: "นายกวิน พงศ์ศิริ",
            image: "/image/carbinet1/kawin.png",
            description: "รัฐมนตรีช่วยว่าการกระทรวงแรงงาน"
        },
        {
            id: 8,
            name: "นายอาร์คโต้ สเปนเซอร์",
            image: "/image/carbinet1/arcto.png",
            description: "รัฐมนตรีช่วยว่าการกระทรวงเศรษฐกิจ"
        }
    ];

    const motionList = document.getElementById("motionList");
    const voteForm = document.getElementById("voteForm");
    const voteMessage = document.getElementById("voteMessage");
    const submitButton = document.getElementById("submitVote");

    const currentUser = JSON.parse(
        localStorage.getItem("currentUser") || "null"
    );

    if (!currentUser) {
        alert("กรุณาเข้าสู่ระบบก่อนลงคะแนน");
        window.location.href = "/";
        return;
    }

    let alreadySubmitted = false;
    let checkingSubmission = true;

    // ==============================
    // BANNER
    // ==============================

    function showBanner(title, message, type = "success") {

        const overlay = document.createElement("div");
        overlay.className = "vote-banner-overlay";

        const isSuccess = type === "success";

        overlay.innerHTML = `
            <div class="vote-banner">
                <div class="vote-banner-icon"
                    style="${isSuccess ? "" : "background:#fee2e2;color:#dc2626;"}">
                    ${isSuccess ? "✓" : "!"}
                </div>

                <h3 style="${isSuccess ? "" : "color:#dc2626;"}">
                    ${title}
                </h3>

                <p>${message}</p>

                <button type="button">ตกลง</button>
            </div>
        `;

        document.body.appendChild(overlay);

        overlay.querySelector("button").addEventListener("click", () => {
            overlay.remove();
        });
    }

    // ==============================
    // FORM LOCK
    // ==============================

    function lockForm() {

        voteForm.querySelectorAll(
            "input, button, textarea, select"
        ).forEach(element => {
            element.disabled = true;
        });

        document.querySelectorAll("[data-vote]").forEach(button => {
            button.disabled = true;
        });

        if (submitButton) {
            submitButton.disabled = true;
            submitButton.textContent = "ใช้สิทธิ์ลงคะแนนแล้ว";
        }
    }

    function unlockForm() {

        if (alreadySubmitted) return;

        voteForm.querySelectorAll(
            "input, button, textarea, select"
        ).forEach(element => {
            element.disabled = false;
        });

        document.querySelectorAll("[data-vote]").forEach(button => {
            button.disabled = false;
        });

        if (submitButton) {
            submitButton.disabled = false;
            submitButton.textContent = "ส่งข้อมูลการลงคะแนน";
        }
    }

    // ==============================
    // CHECK SUBMISSION
    // ==============================

    async function checkSubmission() {

        lockForm();

        try {

            const url = API_URL +
                "?action=checkSubmission&user_id=" +
                encodeURIComponent(currentUser.user_id);

            const response = await fetch(url);

            if (!response.ok) {
                throw new Error("ไม่สามารถตรวจสอบประวัติการลงคะแนนได้");
            }

            const result = await response.json();

            if (!result.success) {
                throw new Error(result.message || "ตรวจสอบข้อมูลไม่สำเร็จ");
            }

            if (result.submitted) {

                alreadySubmitted = true;

                showBanner(
                    "คุณได้ใช้สิทธิ์แล้ว",
                    "ระบบพบว่าคุณได้ส่งผลการลงคะแนนไปเรียบร้อยแล้ว ไม่สามารถลงคะแนนซ้ำได้",
                    "error"
                );

                return;
            }

            alreadySubmitted = false;

        } catch (error) {

            console.error(error);

            voteMessage.textContent =
                "ไม่สามารถตรวจสอบสิทธิ์ได้ กรุณารีเฟรชหน้าเว็บหรือลองใหม่อีกครั้ง";

            voteMessage.style.color = "red";

            // ไม่เปิดให้ลงคะแนนหากตรวจสอบสิทธิ์ไม่ได้
            return;

        } finally {

            checkingSubmission = false;

            if (!alreadySubmitted && !voteMessage.textContent) {
                unlockForm();
            }
        }
    }

    // ==============================
    // VOTE CHOICES
    // ==============================

    const choices = [
        {
            value: "agree",
            label: "🟢 เห็นด้วย",
            color: "green"
        },
        {
            value: "disagree",
            label: "🔴 ไม่เห็นด้วย",
            color: "red"
        },
        {
            value: "none",
            label: "🟡 งดออกเสียง",
            color: "yellow"
        }
    ];

    // ==============================
    // CREATE MOTION LIST
    // ==============================

    motions.forEach(motion => {

        const item = document.createElement("div");
        item.className = "motion-item";

        item.innerHTML = `
            <img
                src="${motion.image}"
                alt="${motion.name}"
                class="motion-image"
                onerror="this.src='/image/default-avatar.png'"
            >

            <div class="box-label">
                ญัตติ: ท่านไว้วางใจ ${motion.name}
                ${motion.description}
                หรือไม่
            </div>

            <div class="vote-options">
                ${choices.map(choice => `
                    <label class="vote-option ${choice.color}">
                        <input
                            type="radio"
                            name="vote_${motion.id}"
                            value="${choice.value}"
                            required
                        >
                        <span>${choice.label}</span>
                    </label>
                `).join("")}
            </div>

            <label for="more_${motion.id}">
                ข้อเสนอแนะสำหรับ ${motion.name}
            </label>

            <input
                type="text"
                id="more_${motion.id}"
                name="more_${motion.id}"
                placeholder="ระบุข้อเสนอแนะ (ถ้ามี)"
            >
        `;

        motionList.appendChild(item);
    });

    // ==============================
    // BULK VOTE
    // ==============================

    document.querySelectorAll("[data-vote]").forEach(button => {

        button.addEventListener("click", () => {

            if (alreadySubmitted || checkingSubmission) return;

            const selectedVote = button.dataset.vote;

            motions.forEach(motion => {

                const radio = voteForm.querySelector(
                    `input[name="vote_${motion.id}"][value="${selectedVote}"]`
                );

                if (radio) {
                    radio.checked = true;
                }

            });

            voteMessage.textContent = "";
        });

    });

    // ==============================
    // SUBMIT VOTE
    // ==============================

    voteForm.addEventListener("submit", async event => {

        event.preventDefault();

        if (checkingSubmission) {
            return;
        }

        if (alreadySubmitted) {
            showBanner(
                "คุณได้ใช้สิทธิ์แล้ว",
                "ไม่สามารถส่งผลการลงคะแนนซ้ำได้",
                "error"
            );
            return;
        }

        if (!voteForm.reportValidity()) {
            return;
        }

        const votes = motions.map(motion => {

            const selected = voteForm.querySelector(
                `input[name="vote_${motion.id}"]:checked`
            );

            if (!selected) {
                throw new Error("กรุณาลงคะแนนให้ครบทุกญัตติ");
            }

            return {
                motion_id: motion.id,
                name: motion.name,
                vote: selected.value,
                suggestion: document.getElementById(
                    `more_${motion.id}`
                ).value.trim()
            };

        });

        const payload = {
            user: currentUser,
            votes: votes,
            submitted_at: new Date().toISOString()
        };

        submitButton.disabled = true;
        submitButton.textContent = "กำลังส่งข้อมูล...";

        try {

            const response = await fetch(API_URL, {
                method: "POST",
                body: new URLSearchParams({
                    payload: JSON.stringify(payload)
                })
            });

            if (!response.ok) {
                throw new Error("ไม่สามารถส่งข้อมูลได้");
            }

            const result = await response.json();

            if (!result.success) {
                throw new Error(result.message || "เกิดข้อผิดพลาด");
            }

            // บันทึกสถานะการใช้สิทธิ์
            alreadySubmitted = true;

            // ล็อกแบบฟอร์มถาวรในหน้าปัจจุบัน
            lockForm();

            voteMessage.textContent = "";

            // แสดง Banner กลางหน้าจอ
            showBanner(
                "ส่งผลการลงคะแนนเรียบร้อยแล้ว",
                "ระบบได้บันทึกผลการลงคะแนนของคุณครบทั้ง 8 ญัตติแล้ว ขอบคุณที่ใช้สิทธิ์",
                "success"
            );

        } catch (error) {

            console.error(error);

            voteMessage.textContent = error.message;
            voteMessage.style.color = "red";

            submitButton.disabled = false;
            submitButton.textContent = "ส่งข้อมูลการลงคะแนน";

        }

    });

    // ตรวจสอบประวัติก่อนเปิดให้ลงคะแนน
    await checkSubmission();

});
