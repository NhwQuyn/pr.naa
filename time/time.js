
document.addEventListener("DOMContentLoaded", () => {

    const birthdayMonth = 3; // April (0-based)
    const birthdayDay = 26;

    const timeZone = "Asia/Ho_Chi_Minh";

    const $ = id => document.getElementById(id);

    // GET VIETNAM TIME

    function getVietnamDate() {
        const parts = new Intl.DateTimeFormat("en-GB", {
            timeZone,
            year: "numeric",
            month: "2-digit",
            day: "2-digit",
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hourCycle: "h23"
        }).formatToParts(new Date());

        const result = {};

        parts.forEach(part => {
            result[part.type] = Number(part.value);
        });

        return result;
    }

    // CLOCK

    function updateClock() {
        const now = new Date();

        $("clock").textContent =
            new Intl.DateTimeFormat("vi-VN", {
                timeZone,
                hour: "2-digit",
                minute: "2-digit",
                second: "2-digit",
                hourCycle: "h23"
            }).format(now);

        $("current-date").textContent =
            new Intl.DateTimeFormat("vi-VN", {
                timeZone,
                weekday: "long",
                day: "numeric",
                month: "long",
                year: "numeric"
            }).format(now);

        $("year").textContent = getVietnamDate().year;
    }

    // CALENDAR

    let current = getVietnamDate();

    let calendarMonth = current.month - 1;
    let calendarYear = current.year;

    function renderCalendar() {

        const firstDay =
            new Date(calendarYear, calendarMonth, 1).getDay();

        const totalDays =
            new Date(calendarYear, calendarMonth + 1, 0).getDate();

        const today = getVietnamDate();

        $("monthYear").textContent =
            new Date(calendarYear, calendarMonth)
            .toLocaleDateString("vi-VN", {
                month: "long",
                year: "numeric"
            });

        const calendar = $("calendar");

        calendar.innerHTML = "";

        ["CN", "T2", "T3", "T4", "T5", "T6", "T7"]
            .forEach(day => {
                const el = document.createElement("div");
                el.className = "calendar-day weekday";
                el.textContent = day;
                calendar.appendChild(el);
            });

        for (let i = 0; i < firstDay; i++) {
            const empty = document.createElement("div");
            calendar.appendChild(empty);
        }

        for (let day = 1; day <= totalDays; day++) {

            const el = document.createElement("div");

            el.className = "calendar-day";
            el.textContent = day;

            if (
                day === today.day &&
                calendarMonth + 1 === today.month &&
                calendarYear === today.year
            ) {
                el.classList.add("today");
            }

            if (
                day === birthdayDay &&
                calendarMonth === birthdayMonth
            ) {
                el.classList.add("birthday");
                el.title = "My Birthday";
            }

            calendar.appendChild(el);
        }
    }

    $("prevMonth").addEventListener("click", () => {
        calendarMonth--;

        if (calendarMonth < 0) {
            calendarMonth = 11;
            calendarYear--;
        }

        renderCalendar();
    });

    $("nextMonth").addEventListener("click", () => {
        calendarMonth++;

        if (calendarMonth > 11) {
            calendarMonth = 0;
            calendarYear++;
        }

        renderCalendar();
    });

    // BIRTHDAY COUNTDOWN

    function updateBirthday() {

        const now = getVietnamDate();

        let birthdayYear = now.year;

        const nowDate = new Date(
            now.year,
            now.month - 1,
            now.day,
            now.hour,
            now.minute,
            now.second
        );

        let nextBirthday = new Date(
            birthdayYear,
            birthdayMonth,
            birthdayDay
        );

        if (nextBirthday <= nowDate) {
            birthdayYear++;
            nextBirthday = new Date(
                birthdayYear,
                birthdayMonth,
                birthdayDay
            );
        }

        const difference = Math.max(
            0,
            nextBirthday.getTime() - nowDate.getTime()
        );

        const seconds = Math.floor(difference / 1000);

        $("days").textContent =
            String(Math.floor(seconds / 86400)).padStart(2, "0");

        $("hours").textContent =
            String(Math.floor((seconds % 86400) / 3600)).padStart(2, "0");

        $("minutes").textContent =
            String(Math.floor((seconds % 3600) / 60)).padStart(2, "0");

        $("seconds").textContent =
            String(seconds % 60).padStart(2, "0");
    }

    renderCalendar();

    updateClock();
    updateBirthday();

    setInterval(() => {
        updateClock();
        updateBirthday();
    }, 1000);

});
