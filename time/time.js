
/* =========================================
   DATE & TIME - JAVASCRIPT
   INFINITE HOURGLASS
   NGUYEN LE THANH LOC
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================
       VIETNAM TIME
    ===================================== */

    const TIMEZONE = "Asia/Ho_Chi_Minh";

    const clockElement = document.getElementById("clock");
    const dateElement = document.getElementById("currentDate");

    function getVietnamParts() {
        const parts = new Intl.DateTimeFormat("en-GB", {
            timeZone: TIMEZONE,
            year: "numeric",
            month: "numeric",
            day: "numeric",
            hour: "numeric",
            minute: "numeric",
            second: "numeric",
            hourCycle: "h23"
        }).formatToParts(new Date());

        const result = {};

        parts.forEach(part => {
            if (part.type !== "literal") {
                result[part.type] = Number(part.value);
            }
        });

        return result;
    }

    function updateClock() {
        const now = new Date();

        if (clockElement) {
            clockElement.textContent =
                new Intl.DateTimeFormat("vi-VN", {
                    timeZone: TIMEZONE,
                    hour: "2-digit",
                    minute: "2-digit",
                    second: "2-digit",
                    hourCycle: "h23"
                }).format(now);
        }

        if (dateElement) {
            const formattedDate =
                new Intl.DateTimeFormat("vi-VN", {
                    timeZone: TIMEZONE,
                    weekday: "long",
                    day: "numeric",
                    month: "long",
                    year: "numeric"
                }).format(now);

            dateElement.textContent =
                formattedDate.charAt(0).toUpperCase() +
                formattedDate.slice(1);
        }
    }

    updateClock();
    setInterval(updateClock, 1000);


    /* =====================================
       INFINITE HOURGLASS
    ===================================== */

    const stage = document.getElementById("hourglassStage");
    const hourglass = document.getElementById("hourglass");

    const pauseButton = document.getElementById("pauseHourglass");
    const resetButton = document.getElementById("resetHourglass");

    const message = document.getElementById("hourglassMessage");
    const cycleStatus = document.getElementById("cycleStatus");

    const CYCLE_DURATION = 8000;

    let isPaused = false;
    let cycleStart = performance.now();
    let pausedAt = 0;
    let accumulatedTime = 0;
    let previousCycle = 0;

    function updateHourglassStatus() {
        if (isPaused) return;

        const now = performance.now();

        const elapsed =
            accumulatedTime + (now - cycleStart);

        const progress = elapsed % CYCLE_DURATION;
        const percentage = progress / CYCLE_DURATION;

        const currentCycle =
            Math.floor(elapsed / CYCLE_DURATION) + 1;

        if (currentCycle !== previousCycle) {
            previousCycle = currentCycle;
        }

        if (percentage < 0.45) {

            message.textContent = "Cát đang chảy xuống...";
            cycleStatus.textContent = "SAND FLOWING · CYCLE " + currentCycle;

        } else if (percentage < 0.50) {

            message.textContent = "Bình dưới đã đầy!";
            cycleStatus.textContent = "SAND CHAMBER FULL";

        } else if (percentage < 0.55) {

            message.textContent = "Đồng hồ cát đang tự lật 180°...";
            cycleStatus.textContent = "AUTOMATIC FLIP";

        } else if (percentage < 0.95) {

            message.textContent = "Cát tiếp tục chảy sau khi lật...";
            cycleStatus.textContent = "NEW FLOW · CYCLE " + currentCycle;

        } else {

            message.textContent = "Chuẩn bị hoàn thành vòng lặp...";
            cycleStatus.textContent = "INFINITE LOOP";
        }
    }

    function pauseHourglass() {

        if (!stage) return;

        isPaused = !isPaused;

        stage.classList.toggle("hourglass-paused", isPaused);

        if (isPaused) {

            pausedAt = performance.now();

            pauseButton.innerHTML =
                '<i class="fa-solid fa-play"></i> TIẾP TỤC CÁT';

            message.textContent = "Đồng hồ cát đang tạm dừng.";
            cycleStatus.textContent = "HOURGLASS PAUSED";

        } else {

            accumulatedTime += pausedAt - cycleStart;
            cycleStart = performance.now();

            pauseButton.innerHTML =
                '<i class="fa-solid fa-pause"></i> TẠM DỪNG CÁT';

            cycleStart = performance.now();
            accumulatedTime = getCurrentElapsed();

            message.textContent = "Cát tiếp tục chảy...";
            cycleStatus.textContent = "INFINITE LOOP ACTIVE";
        }
    }

    function getCurrentElapsed() {
        return accumulatedTime;
    }

    function resetHourglass() {

        if (!stage || !hourglass) return;

        isPaused = false;
        accumulatedTime = 0;
        previousCycle = 0;
        cycleStart = performance.now();

        stage.classList.remove("hourglass-paused");

        pauseButton.innerHTML =
            '<i class="fa-solid fa-pause"></i> TẠM DỪNG CÁT';

        message.textContent = "Cát bắt đầu chảy...";
        cycleStatus.textContent = "INFINITE LOOP ACTIVE";

        /*
          Restart every animation together.
        */

        const animatedElements = [
            hourglass,
            ...hourglass.querySelectorAll(".sand, .sand-stream")
        ];

        animatedElements.forEach(element => {
            element.style.animation = "none";
            void element.offsetWidth;
            element.style.animation = "";
        });
    }

    if (pauseButton) {
        pauseButton.addEventListener("click", pauseHourglass);
    }

    if (resetButton) {
        resetButton.addEventListener("click", resetHourglass);
    }

    /*
      Update status without interrupting CSS animations.
    */

    setInterval(updateHourglassStatus, 100);


    /* =====================================
       CALENDAR
    ===================================== */

    const calendarElement = document.getElementById("calendar");
    const monthYearElement = document.getElementById("monthYear");

    const previousButton = document.getElementById("prevMonth");
    const nextButton = document.getElementById("nextMonth");

    const monthNames = [
        "January", "February", "March",
        "April", "May", "June",
        "July", "August", "September",
        "October", "November", "December"
    ];

    let currentVietnamDate = getVietnamParts();

    let displayedYear = currentVietnamDate.year;
    let displayedMonth = currentVietnamDate.month - 1;

    function renderCalendar() {

        if (!calendarElement || !monthYearElement) return;

        calendarElement.innerHTML = "";

        monthYearElement.textContent =
            `${monthNames[displayedMonth]} ${displayedYear}`;

        const firstDay = new Date(
            Date.UTC(displayedYear, displayedMonth, 1)
        ).getUTCDay();

        const totalDays = new Date(
            Date.UTC(displayedYear, displayedMonth + 1, 0)
        ).getUTCDate();

        /*
          Convert Sunday-first to Monday-first.
        */

        const startOffset = (firstDay + 6) % 7;

        for (let i = 0; i < startOffset; i++) {

            const emptyCell = document.createElement("div");

            emptyCell.className = "calendar-day empty";

            calendarElement.appendChild(emptyCell);
        }

        for (let day = 1; day <= totalDays; day++) {

            const cell = document.createElement("div");

            cell.className = "calendar-day";
            cell.textContent = day;

            const isToday =
                day === currentVietnamDate.day &&
                displayedMonth === currentVietnamDate.month - 1 &&
                displayedYear === currentVietnamDate.year;

            const isBirthday =
                day === 26 &&
                displayedMonth === 3;

            if (isToday) {
                cell.classList.add("today");
                cell.title = "Today";
            }

            if (isBirthday) {
                cell.classList.add("birthday");
                cell.title = "Birthday - 26 April";
            }

            calendarElement.appendChild(cell);
        }
    }

    function changeMonth(amount) {

        displayedMonth += amount;

        if (displayedMonth > 11) {
            displayedMonth = 0;
            displayedYear++;
        }

        if (displayedMonth < 0) {
            displayedMonth = 11;
            displayedYear--;
        }

        renderCalendar();
    }

    if (previousButton) {
        previousButton.addEventListener("click", () => {
            changeMonth(-1);
        });
    }

    if (nextButton) {
        nextButton.addEventListener("click", () => {
            changeMonth(1);
        });
    }

    renderCalendar();


    /* =====================================
       BIRTHDAY COUNTDOWN
       26 APRIL - VIETNAM TIME
    ===================================== */

    const daysElement = document.getElementById("days");
    const hoursElement = document.getElementById("hours");
    const minutesElement = document.getElementById("minutes");
    const secondsElement = document.getElementById("seconds");

    function updateBirthdayCountdown() {

        if (
            !daysElement ||
            !hoursElement ||
            !minutesElement ||
            !secondsElement
        ) return;

        const vn = getVietnamParts();

        /*
          Shift current timestamp to UTC+7 wall-clock time.
          UTC getters then represent Vietnam calendar fields.
        */

        const vietnamNow =
            Date.now() + 7 * 60 * 60 * 1000;

        const thisYearBirthday = Date.UTC(
            vn.year, 3, 26, 0, 0, 0
        );

        let nextBirthday = thisYearBirthday;

        if (vietnamNow >= thisYearBirthday) {
            nextBirthday = Date.UTC(
                vn.year + 1, 3, 26, 0, 0, 0
            );
        }

        let difference = Math.max(
            0,
            nextBirthday - vietnamNow
        );

        const days = Math.floor(
            difference / (1000 * 60 * 60 * 24)
        );

        difference %= 1000 * 60 * 60 * 24;

        const hours = Math.floor(
            difference / (1000 * 60 * 60)
        );

        difference %= 1000 * 60 * 60;

        const minutes = Math.floor(
            difference / (1000 * 60)
        );

        difference %= 1000 * 60;

        const seconds = Math.floor(
            difference / 1000
        );

        daysElement.textContent = String(days).padStart(2, "0");
        hoursElement.textContent = String(hours).padStart(2, "0");
        minutesElement.textContent = String(minutes).padStart(2, "0");
        secondsElement.textContent = String(seconds).padStart(2, "0");
    }

    updateBirthdayCountdown();
    setInterval(updateBirthdayCountdown, 1000);

});
