// 1. التحقق من نموذج التواصل في صفحة Contact
const contactForm = document.getElementById("contactForm");
if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();
        const name = document.getElementById("fullName").value.trim();
        const email = document.getElementById("email").value.trim();
        const subject = document.getElementById("subject").value.trim();
        const message = document.getElementById("message").value.trim();
        const feedback = document.getElementById("formFeedback");

        if (name === "" || email === "" || subject === "" || message === "") {
            feedback.textContent = "يرجى ملء جميع الحقول المطلوبة قبل الإرسال.";
            feedback.style.color = "#B00020";
            return;
        }

        if (!email.includes("@") || !email.includes(".")) {
            feedback.textContent = "يرجى إدخال بريد إلكتروني صحيح.";
            feedback.style.color = "#B00020";
            return;
        }

        feedback.textContent = "شكراً لك " + name + "! تم استلام طلبك بنجاح وسنتواصل معك قريباً.";
        feedback.style.color = "#1B5E20";
        contactForm.reset();
    });
}

// 2. حاسبة التكلفة التقديرية في صفحة About
const calcBtn = document.getElementById("calcBtn");
if (calcBtn) {
    calcBtn.addEventListener("click", function () {
        const basePrice = Number(document.getElementById("packageSelect").value);
        const guests = Number(document.getElementById("guestCount").value);
        const result = document.getElementById("calcResult");

        if (guests < 20) {
            result.textContent = "الحد الأدنى لعدد الضيوف هو 20 ضيفاً.";
            result.style.color = "#B00020";
            return;
        }

        const total = basePrice + (guests * 2000);
        result.textContent = "التكلفة التقديرية الإجمالية: " + total.toLocaleString() + " د.ع";
        result.style.color = "#1B5E20";
    });
}