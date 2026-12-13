// 1. جلب عنصر النص المتحرك في الصفحة الرئيسية وعرض الجمل بالتتابع
const typeTarget = document.getElementById("typeText");

if (typeTarget) {
  const messages = [
    "أهلاً بكم في الموقع الرسمي لنادي الحلة الرياضي في بابل...",
    "تأسس النادي عام 1964 لخدمة الرياضيين والناشئين في محافظة بابل...",
    "تواصل معنا عبر واتساب أو زر موقع الملعب للوصول المباشر..."
  ];

  let msgIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function runTypewriter() {
    const currentMsg = messages[msgIndex];

    if (!isDeleting) {
      typeTarget.textContent = currentMsg.slice(0, charIndex + 1);
      charIndex++;

      if (charIndex === currentMsg.length) {
        isDeleting = true;
        setTimeout(runTypewriter, 1500);
        return;
      }
    } else {
      typeTarget.textContent = currentMsg.slice(0, charIndex - 1);
      charIndex--;

      if (charIndex === 0) {
        isDeleting = false;
        msgIndex = (msgIndex + 1) % messages.length;
      }
    }

    setTimeout(runTypewriter, isDeleting ? 30 : 55);
  }

  runTypewriter();
}

// 2. حساب السعرات الحرارية التقريبية بناءً على الوزن ومدة التمرين بالدقائق
const calcButton = document.getElementById("calcBtn");
const calcResult = document.getElementById("calOut");

if (calcButton && calcResult) {
  calcButton.addEventListener("click", function () {
    const weightKg = Number(document.getElementById("weight").value);
    const minutes = Number(document.getElementById("mins").value);

    if (weightKg <= 0 || minutes <= 0) {
      calcResult.textContent = "يرجى إدخال وزن ومدة تمرين صحيحة أكبر من صفر.";
      return;
    }

    const calories = Math.round(7 * weightKg * (minutes / 60));
    calcResult.textContent = "السعرات الحرارية المحروقة تقريباً: " + calories + " سعرة.";
  });
}

// 3. التحقق من حقول نموذج التواصل وتحويل الرسالة تلقائياً إلى واتساب النادي
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

if (contactForm && formStatus) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const nameVal = document.getElementById("senderName").value.trim();
    const emailVal = document.getElementById("senderEmail").value.trim();
    const phoneVal = document.getElementById("senderPhone").value.trim();
    const subjectVal = document.getElementById("msgSubject").value.trim();
    const bodyVal = document.getElementById("msgBody").value.trim();

    if (!nameVal || !emailVal|| !phoneVal || !subjectVal  ||!bodyVal) {
      formStatus.textContent = "يرجى ملء جميع الحقول (الاسم، البريد، الهاتف، الموضوع، الرسالة).";
      return;
    }

    if (!emailVal.includes("@") || !emailVal.includes(".")) {
      formStatus.textContent = "يرجى إدخال بريد إلكتروني صحيح.";
      return;
    }

    const phoneDigits = phoneVal.replace(/\D/g, "");
    if (phoneDigits.length < 10) {
      formStatus.textContent = "يرجى إدخال رقم هاتف صحيح لا يقل عن 10 أرقام.";
      return;
    }

    const clubWhatsApp = "9647885877600";
    const fullMessage =
      "مرحباً نادي الحلة الرياضي\n" +
      "الاسم: " + nameVal + "\n" +
      "البريد الإلكتروني: " + emailVal + "\n" +
      "رقم الهاتف: " + phoneVal + "\n" +
      "الموضوع: " + subjectVal + "\n" +
      "الرسالة: " + bodyVal;

   const waLink = "https://wa.me/" + clubWhatsApp + "?text=" + encodeURIComponent(fullMessage);

    formStatus.textContent = "تم تجهيز الرسالة وجارٍ فتح واتساب...";
    window.open(waLink, "_blank", "noopener,noreferrer");
  });
}