// رسالة ترحيب تظهر داخل الصفحة عند الضغط على الزر
const welcomeBtn = document.getElementById("welcomeBtn");
const welcomeMessage = document.getElementById("welcomeMessage");

welcomeBtn.addEventListener("click", function () {
  welcomeMessage.textContent = "أهلاً بك! نتمنى لك قراءة ممتعة ومفيدة 🌟";
});

// تغيير ألوان الصفحة عند الضغط على الزر
const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function () {
  document.body.classList.toggle("alt-theme");

  if (document.body.classList.contains("alt-theme")) {
    themeBtn.textContent = "العودة للألوان الأصلية";
  } else {
    themeBtn.textContent = "غيّر ألوان الصفحة";
  }
});
