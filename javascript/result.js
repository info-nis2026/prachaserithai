
document.addEventListener("DOMContentLoaded", () => {

    /* =========================
       CONFIGURATION
    ========================= */

    const API_URL =
        "https://script.google.com/macros/s/AKfycbwdAEvcN4nhBGVcYUjFGR-_rG3i4GnYWaaQAWBuY8ojRL_6CYu1KjPyDPNPVMfYKTn4/exec";

    const REFRESH_INTERVAL = 120000; // 2 นาที


    /* =========================
       CABINET DATA
    ========================= */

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


    /* =========================
       ELEMENTS
    ========================= */

    const slider = document.getElementById("slider-cabinet");
    const resultBoard = document.getElementById("result-board");

    const people = document.getElementById("people");
    const peopleNoConfidence =
        document.getElementById("people_no_confidence");

    const mpVotePM = document.getElementById("mp_vote_pm");
    const lastUpdate = document.getElementById("last-update");


    /* =========================
       HELPERS
    ========================= */

    function formatNumber(value) {
        return Number(value || 0).toLocaleString("th-TH");
    }

    function escapeHTML(value) {
        return String(value ?? "").replace(/[&<>"']/g, char => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        })[char]);
    }

    function getPercentage(value) {
        const number = Number(value);
        return Number.isFinite(number)
            ? Math.max(0, Math.min(100, number))
            : 0;
    }


    /* =========================
       RENDER CABINET SLIDER
    ========================= */

    function renderCabinet(data) {

        slider.innerHTML = data.map((item, index) => {

            const percentage = getPercentage(item["ไม่ไว้วางใจ %"]);

            return `
                <div class="cabinet-card">

                    <div class="cabinet-image">
                        <img
                            src="${item.image}"
                            alt="${escapeHTML(item.name)}"
                            loading="lazy"
                            onerror="this.style.display='none'"
                        >
                    </div>

                    <div class="cabinet-info">
                        <h3>${escapeHTML(item.name)}</h3>

                        <p>${escapeHTML(item.description)}</p>

                        <div class="cabinet-vote">
                            <span>ไม่ไว้วางใจ</span>
                            <strong>${percentage}%</strong>
                        </div>

                        <div class="rbar">
                            <div class="rbar-fill"
                                style="width: ${percentage}%">
                            </div>
                        </div>

                        <div class="rbar-label">
                            ${percentage}% ไม่ไว้วางใจ
                        </div>
                    </div>

                </div>
            `;

        }).join("");
    }


    /* =========================
       RENDER RESULT BOARD
    ========================= */

    function renderResultBoard(data) {

        // เรียงเปอร์เซ็นต์ไม่ไว้วางใจจากมากไปน้อย
        const sortedData = [...data].sort((a, b) => {
            return getPercentage(b["ไม่ไว้วางใจ %"]) -
                   getPercentage(a["ไม่ไว้วางใจ %"]);
        });

        resultBoard.innerHTML = sortedData.map((item, index) => {

            const cabinet = motions.find(
                motion => motion.name === item.motion_name
            );

            const image = cabinet
                ? cabinet.image
                : "";

            const percentage = getPercentage(item["ไม่ไว้วางใจ %"]);

            return `
                <div class="result-card">

                    <div class="result-rank">
                        ${index + 1}
                    </div>

                    <div class="result-image">
                        ${image ? `
                            <img
                                src="${image}"
                                alt="${escapeHTML(item.motion_name)}"
                                loading="lazy"
                            >
                        ` : ""}
                    </div>

                    <div class="result-content">

                        <h3>${escapeHTML(item.motion_name)}</h3>

                        <div class="result-votes">
                            <span>
                                ไม่ไว้วางใจ:
                                ${formatNumber(item["ไม่ไว้วางใจ"])}
                            </span>

                            <span>
                                ไว้วางใจ:
                                ${formatNumber(item["ไว้วางใจ"])}
                            </span>

                            <span>
                                งดออกเสียง:
                                ${formatNumber(item["งดออกเสียง"])}
                            </span>
                        </div>

                        <div class="vote-progress">
                            <div
                                class="vote-progress-bar"
                                style="width:${percentage}%"
                            ></div>
                        </div>

                    </div>

                    <div class="result-percentage">
                        <strong>${percentage}%</strong>
                        <small>ไม่ไว้วางใจ</small>
                    </div>

                </div>
            `;

        }).join("");
    }


    /* =========================
       UPDATE STATISTICS
    ========================= */

    function updateStatistics(summary) {

        people.textContent = formatNumber(
            summary["จำนวนคนร่วมลงมติ"]
        );

        peopleNoConfidence.textContent =
            summary["จำนวนรัฐมนตรีที่ประชาชนไม่ไว้วางใจ"] || "0";

        mpVotePM.textContent = formatNumber(
            summary["จำนวนสมาชิกรัฐสภาที่ไม่ไว้วางใจนายกรัฐมนตรี"]
        );
    }


    /* =========================
       FETCH API
    ========================= */

    async function fetchData() {

        try {

            const response = await fetch(API_URL, {
                cache: "no-store"
            });

            if (!response.ok) {
                throw new Error("HTTP Error: " + response.status);
            }

            const data = await response.json();

            if (!data.success) {
                throw new Error("API returned unsuccessful response");
            }

            // จับคู่ข้อมูล API กับข้อมูลรัฐมนตรี
            const cabinetData = motions.map(motion => {

                const result = data.individual.find(
                    item => item.motion_name === motion.name
                );

                return {
                    ...motion,
                    ...(result || {
                        "ไม่ไว้วางใจ": 0,
                        "ไว้วางใจ": 0,
                        "งดออกเสียง": 0,
                        "ไม่ไว้วางใจ %": 0
                    })
                };
            });

            // แสดง Slider
            renderCabinet(cabinetData);

            // แสดงกระดานผล
            renderResultBoard(cabinetData);

            // อัปเดตสถิติ
            updateStatistics(data.summary);

            // เวลาอัปเดตล่าสุด
            lastUpdate.textContent =
                "อัปเดตล่าสุด: " +
                new Date().toLocaleString("th-TH");

        } catch (error) {

            console.error("Fetch Error:", error);

            if (!resultBoard.innerHTML ||
                resultBoard.textContent.includes("กำลังโหลด")) {
                resultBoard.textContent =
                    "ไม่สามารถโหลดข้อมูลได้ กรุณาลองใหม่อีกครั้ง";
            }

        }
    }


    /* =========================
       INITIALIZE
    ========================= */

    // โหลดครั้งแรก
    fetchData();

    // อัปเดตทุก 2 นาที
    setInterval(fetchData, REFRESH_INTERVAL);

});
