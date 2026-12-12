
/* ========================================
   BANKING CHOICE SYSTEM
   Nguyen Le Thanh Loc
======================================== */

const bankData = {
    vcb: {
        name: "VIETCOMBANK",
        holder: "NGUYEN LE THANH LOC",
        number: "YOUR_VCB_ACCOUNT_NUMBER",
        qr: "YOUR_VCB_QR_IMAGE_URL",
        numberTitle: "ACCOUNT NUMBER"
    },

    mb: {
        name: "MB BANK",
        holder: "NGUYEN LE THANH LOC",
        number: "YOUR_MB_ACCOUNT_NUMBER",
        qr: "YOUR_MB_QR_IMAGE_URL",
        numberTitle: "ACCOUNT NUMBER"
    },

    momo: {
        name: "MOMO",
        holder: "NGUYEN LE THANH LOC",
        number: "YOUR_MOMO_PHONE_NUMBER",
        qr: "YOUR_MOMO_QR_IMAGE_URL",
        numberTitle: "PHONE NUMBER"
    }
};

/* ELEMENTS */
const bankModal = document.getElementById("bankModal");
const bankModalTitle = document.getElementById("bankModalTitle");
const numberOptionTitle = document.getElementById("numberOptionTitle");

const bankOptions = document.getElementById("bankOptions");
const bankQRView = document.getElementById("bankQRView");
const bankQRImage = document.getElementById("bankQRImage");

const chooseQR = document.getElementById("chooseQR");
const chooseNumber = document.getElementById("chooseNumber");
const backBankOptions = document.getElementById("backBankOptions");
const closeBankModal = document.getElementById("closeBankModal");

const bankOverlay = document.querySelector(".bank-modal-overlay");

let selectedBank = null;

/* OPEN BANKING MODAL */
document.querySelectorAll(".copy-bank").forEach(button => {

    button.addEventListener("click", () => {

        selectedBank = bankData[button.dataset.bank];

        if (!selectedBank) return;

        bankModalTitle.textContent = selectedBank.name;
        numberOptionTitle.textContent = selectedBank.numberTitle;

        bankOptions.style.display = "grid";

        bankQRView.classList.remove("active");
        bankQRImage.removeAttribute("src");

        bankModal.classList.add("open");
        bankModal.setAttribute("aria-hidden", "false");

    });

});

/* CHOOSE QR CODE */
chooseQR.addEventListener("click", () => {

    if (!selectedBank) return;

    if (
        !selectedBank.qr ||
        selectedBank.qr.startsWith("YOUR_")
    ) {
        alert("QR Code has not been added yet.");
        return;
    }

    bankQRImage.src = selectedBank.qr;

    bankOptions.style.display = "none";
    bankQRView.classList.add("active");

});

/* COPY ACCOUNT INFORMATION */
chooseNumber.addEventListener("click", async () => {

    if (!selectedBank) return;

    if (
        !selectedBank.number ||
        selectedBank.number.startsWith("YOUR_")
    ) {
        alert("Account information has not been added yet.");
        return;
    }

    const text = `${selectedBank.holder} - ${selectedBank.number}`;

    try {

        await navigator.clipboard.writeText(text);

        alert("Copied successfully!");

        closeBankingModal();

    } catch (error) {

        alert("Unable to copy. Please check your browser permissions.");

    }

});

/* BACK TO BANK OPTIONS */
backBankOptions.addEventListener("click", () => {

    bankQRView.classList.remove("active");
    bankQRImage.removeAttribute("src");

    bankOptions.style.display = "grid";

});

/* CLOSE MODAL */
function closeBankingModal() {

    bankModal.classList.remove("open");
    bankModal.setAttribute("aria-hidden", "true");

    bankQRView.classList.remove("active");
    bankQRImage.removeAttribute("src");

    bankOptions.style.display = "grid";

    selectedBank = null;

}

closeBankModal.addEventListener("click", closeBankingModal);

bankOverlay.addEventListener("click", closeBankingModal);

/* CLOSE WITH ESCAPE */
document.addEventListener("keydown", event => {

    if (event.key === "Escape" && bankModal.classList.contains("open")) {
        closeBankingModal();
    }

});
