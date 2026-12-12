
/* ========================================
   ABOUT ME - JAVASCRIPT
   Nguyen Le Thanh Loc
======================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* MOBILE NAVIGATION */

    const menuToggle = document.querySelector(".menu-toggle");
    const navigation = document.querySelector(".navigation");

    if (menuToggle && navigation) {

        menuToggle.addEventListener("click", () => {
            const isOpen = navigation.classList.toggle("active");

            menuToggle.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

            menuToggle.innerHTML = isOpen
                ? '<i class="fa-solid fa-xmark"></i>'
                : '<i class="fa-solid fa-bars"></i>';
        });

        navigation.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                navigation.classList.remove("active");

                menuToggle.setAttribute(
                    "aria-expanded",
                    "false"
                );

                menuToggle.innerHTML =
                    '<i class="fa-solid fa-bars"></i>';
            });
        });

        document.addEventListener("click", event => {
            if (
                !navigation.contains(event.target) &&
                !menuToggle.contains(event.target)
            ) {
                navigation.classList.remove("active");

                menuToggle.setAttribute(
                    "aria-expanded",
                    "false"
                );

                menuToggle.innerHTML =
                    '<i class="fa-solid fa-bars"></i>';
            }
        });
    }


    /* CURRENT YEAR */

    const yearElement = document.getElementById("current-year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }


    /* BANKING COPY FUNCTION */

    document.querySelectorAll(".copy-bank").forEach(button => {

        button.addEventListener("click", async () => {

            const bank = button.dataset.copy;

            const accountElement = document.getElementById(
                bank === "vcb" ? "vcb-number" : "mb-number"
            );

            const accountNumber =
                accountElement?.textContent.trim();

            const textElement = button.querySelector("span");
            const iconElement = button.querySelector("i");

            if (!accountNumber ||
                accountNumber.startsWith("YOUR_")) {

                textElement.textContent = "CHƯA CÓ SỐ TÀI KHOẢN";

                setTimeout(() => {
                    textElement.textContent = "SAO CHÉP";
                }, 1800);

                return;
            }

            try {

                if (!navigator.clipboard) {
                    throw new Error("Clipboard unavailable");
                }

                await navigator.clipboard.writeText(accountNumber);

                textElement.textContent = "ĐÃ SAO CHÉP";

                iconElement.className =
                    "fa-solid fa-check";

                button.classList.add("copied");

                setTimeout(() => {
                    textElement.textContent = "SAO CHÉP";

                    iconElement.className =
                        "fa-regular fa-copy";

                    button.classList.remove("copied");
                }, 1800);

            } catch (error) {

                textElement.textContent =
                    "KHÔNG THỂ SAO CHÉP";

                setTimeout(() => {
                    textElement.textContent = "SAO CHÉP";
                }, 1800);
            }

        });

    });


    /* SCROLL REVEAL */

    const revealElements = document.querySelectorAll(
        ".section-heading, .who-card, .story-card, " +
        ".vision-card, .social-link, .banking-card"
    );

    revealElements.forEach(element => {
        element.classList.add("reveal");
    });

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(
            entries => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {
                        entry.target.classList.add("visible");
                        observer.unobserve(entry.target);
                    }

                });

            },
            {
                threshold: 0.12
            }
        );

        revealElements.forEach(element => {
            observer.observe(element);
        });

    } else {

        revealElements.forEach(element => {
            element.classList.add("visible");
        });

    }

});


/* ========================================
   BANKING COPY & QR
======================================== */

const bankingData = {
    vcb: {
        name: "NGUYEN LE THANH LOC",
        number: "YOUR_VCB_ACCOUNT_NUMBER",
        qr: "",
        numberTitle: "ACCOUNT NUMBER"
    },

    mb: {
        name: "NGUYEN LE THANH LOC",
        number: "YOUR_MB_ACCOUNT_NUMBER",
        qr: "",
        numberTitle: "ACCOUNT NUMBER"
    },

    momo: {
        name: "NGUYEN LE THANH LOC",
        number: "YOUR_MOMO_PHONE_NUMBER",
        qr: "",
        numberTitle: "PHONE NUMBER"
    }
};

let selectedBank = null;
let selectedButton = null;

const bankModal = document.getElementById("bankModal");
const bankModalTitle = document.getElementById("bankModalTitle");
const numberOptionTitle = document.getElementById("numberOptionTitle");
const bankQRView = document.getElementById("bankQRView");
const bankQRImage = document.getElementById("bankQRImage");
const bankOptions = document.getElementById("bankOptions");

/* OPEN BANKING MODAL */
document.querySelectorAll(".copy-bank").forEach(button => {

    button.addEventListener("click", () => {

        const type = button.dataset.bank;
        selectedBank = bankingData[type];
        selectedButton = button;

        if (!selectedBank) return;

        bankModalTitle.textContent = type.toUpperCase();
        numberOptionTitle.textContent = selectedBank.numberTitle;

        bankOptions.style.display = "grid";
        bankQRView.classList.remove("active");

        bankModal.classList.add("open");

    });

});

/* CHOOSE QR */
document.getElementById("chooseQR").addEventListener("click", () => {

    if (!selectedBank) return;

    if (!selectedBank.qr) {
        alert("QR Code chưa được cập nhật.");
        return;
    }

    bankQRImage.src = selectedBank.qr;

    bankOptions.style.display = "none";
    bankQRView.classList.add("active");

});

/* COPY ACCOUNT INFORMATION */
document.getElementById("chooseNumber").addEventListener("click", async () => {

    if (!selectedBank || !selectedButton) return;

    const text = `${selectedBank.name} - ${selectedBank.number}`;

    try {

        await navigator.clipboard.writeText(text);

        const original = selectedButton.innerHTML;

        selectedButton.innerHTML =
            '<i class="fa-solid fa-check"></i><span>ĐÃ SAO CHÉP</span>';

        setTimeout(() => {
            selectedButton.innerHTML = original;
        }, 1800);

        bankModal.classList.remove("open");

    } catch (error) {

        console.error("Copy failed:", error);
        alert("Không thể sao chép. Hãy thử lại.");

    }

});

/* BACK TO OPTIONS */
document.getElementById("backBankOptions").addEventListener("click", () => {

    bankQRView.classList.remove("active");
    bankOptions.style.display = "grid";

});

/* CLOSE MODAL */
function closeBankModal() {
    bankModal.classList.remove("open");
}

document.getElementById("closeBankModal")
    .addEventListener("click", closeBankModal);

document.querySelector(".bank-modal-overlay")
    .addEventListener("click", closeBankModal);

/* CLOSE WITH ESC */
document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closeBankModal();
    }
});

/* ========================================
   BANKING CHOICE MODAL
======================================== */

.bank-modal {
    position: fixed;
    inset: 0;
    z-index: 9999;

    display: flex;
    align-items: center;
    justify-content: center;

    padding: 18px;

    opacity: 0;
    visibility: hidden;

    transition: .25s;
}

.bank-modal.open {
    opacity: 1;
    visibility: visible;
}

.bank-modal-overlay {
    position: absolute;
    inset: 0;

    background: rgba(3, 2, 12, .82);
    backdrop-filter: blur(10px);
}

.bank-modal-content {
    position: relative;
    z-index: 1;

    width: min(400px, 100%);
    padding: 25px;

    background: #151329;
    border: 1px solid rgba(157,126,255,.25);
    border-radius: 18px;

    transform: translateY(15px);
    transition: .25s;
}

.bank-modal.open .bank-modal-content {
    transform: translateY(0);
}

.bank-modal-close {
    position: absolute;
    top: 15px;
    right: 15px;

    width: 32px;
    height: 32px;

    border: 0;
    border-radius: 9px;

    color: #fff;
    background: rgba(255,255,255,.08);
    cursor: pointer;
}

.bank-modal-label {
    color: #a78bfa;
    font-size: 10px;
    letter-spacing: 2px;
}

.bank-modal-content h3 {
    margin: 12px 0 7px;
    color: #fff;
    font-size: 22px;
}

.bank-modal-content > p {
    color: #aaa2bd;
    font-size: 13px;
    margin-bottom: 20px;
}

.bank-options {
    display: grid;
    gap: 10px;
}

.bank-option {
    display: flex;
    align-items: center;
    gap: 13px;

    width: 100%;
    padding: 15px;

    color: #fff;
    background: #201d35;

    border: 1px solid rgba(157,126,255,.18);
    border-radius: 12px;

    text-align: left;
    cursor: pointer;
    transition: .2s;
}

.bank-option:hover {
    background: #292343;
    border-color: #8647ff;
}

.bank-option > i:first-child {
    font-size: 21px;
    color: #bd91ff;
}

.bank-option span {
    flex: 1;
    display: grid;
    gap: 4px;
}

.bank-option strong {
    font-size: 12px;
}

.bank-option small {
    color: #aaa2bd;
    font-size: 11px;
}

.bank-option > i:last-child {
    font-size: 12px;
    color: #aaa2bd;
}

.bank-qr-view {
    display: none;
    text-align: center;
}

.bank-qr-view.active {
    display: block;
}

.bank-qr-view img {
    display: block;
    width: min(230px, 100%);
    aspect-ratio: 1;
    object-fit: contain;
    margin: 15px auto;
    padding: 10px;
    background: #fff;
    border-radius: 12px;
}

.bank-qr-view p {
    color: #aaa2bd;
    font-size: 12px;
}

#backBankOptions {
    margin-top: 15px;
    padding: 9px 16px;
    color: #fff;
    background: #292343;
    border: 0;
    border-radius: 8px;
    cursor: pointer;
}
