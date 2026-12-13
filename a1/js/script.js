// 1. نص متحرك ينكتب حرف حرف في الصفحة الرئيسية
let typeText = document.getElementById("typeText");

if (typeText) {
  let sentences = [
    "أهلاً بكم في الموقع الرسمي لنادي الحلة الرياضي في بابل...",
    "تأسس النادي عام 1964 ليصنع أجيالاً من الأبطال في كرة القدم والسلة...",
    "باب التسجيل مفتوح لفئات الناشئين والشباب - تواصل معنا الآن!"
  ];

  let sIndex = 0;
  let cIndex = 0;
  let deleting = false;

  function typeLoop() {
    let current = sentences[sIndex];

    if (!deleting) {
      typeText.textContent = current.slice(0, cIndex + 1);
      cIndex++;
      if (cIndex === current.length) {
        deleting = true;
        setTimeout(typeLoop, 1500);
        return;
      }
    } else {
      typeText.textContent = current.slice(0, cIndex - 1);
      cIndex--;
      if (cIndex === 0) {
        deleting = false;
        sIndex = (sIndex + 1) % sentences.length;
      }
    }

    setTimeout(typeLoop, deleting ? 30 : 55);
  }

  typeLoop();
}

// 2. حاسبة السعرات في صفحة about
let calcBtn = document.getElementById("calcBtn");
let calOut = document.getElementById("calOut");

if (calcBtn && calOut) {
  calcBtn.onclick = function () {
    let w = Number(document.getElementById("weight").value);
    let m = Number(document.getElementById("mins").value);

    if (w <= 0 || m <= 0) {
      calOut.textContent = "دخل وزن ومدة صحيحة أكبر من صفر.";
      return;
    }

    let cal = Math.round(7 * w * (m / 60));
    calOut.textContent = "السعرات المحروقة تقريباً: " + cal + " سعرة.";
  };
}

// 3. تغيير حقل التواصل بين البريد والهاتف في صفحة contact
let contactType = document.getElementById("contactType");
let contactLabel = document.getElementById("contactLabel");
let contactValue = document.getElementById("contactValue");

function syncContactField() {
  if (!contactType  !contactLabel  !contactValue) return;

  if (contactType.value === "phone") {
    contactLabel.textContent = "رقم الهاتف";
    contactValue.type = "tel";
    contactValue.placeholder = "مثال: 07801234567";
  } else {
    contactLabel.textContent = "البريد الإلكتروني";
    contactValue.type = "email";
    contactValue.placeholder = "example@mail.com";
  }
}

if (contactType && contactLabel && contactValue) {
  syncContactField();
  contactType.addEventListener("change", function () {
    contactValue.value = "";
    syncContactField();
  });
}

// 4. التحقق من نموذج التواصل في صفحة contact
let msgForm = document.getElementById("msgForm");
let formOut = document.getElementById("formOut");

if (msgForm && formOut) {
  msgForm.addEventListener("submit", function (e) {
    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let method = contactType ? contactType.value : "email";
    let info = contactValue ? contactValue.value.trim() : "";
    let subject = document.getElementById("subject").value.trim();
    let message = document.getElementById("message").value.trim();

    if (name === ""  info === ""  subject === "" || message === "") {
      formOut.textContent = "يرجى ملء جميع الحقول.";
      return;
    }

    if (method === "email" && !info.includes("@")) {
      formOut.textContent = "اكتب بريد إلكتروني صحيح.";
      return;
    }

    let digitsOnly = info.replace(/\D/g, "");
    if (method === "phone" && digitsOnly.length < 10) {
      formOut.textContent = "اكتب رقم هاتف صحيح لا يقل عن 10 أرقام.";
      return;
    }

    let methodText = method === "phone" ? "رقم الهاتف" : "البريد الإلكتروني";
    formOut.textContent =
      "تم استلام رسالتك يا " + name + "، سنتواصل معك عبر " + methodText + ".";
    msgForm.reset();
    syncContactField();
  });
}