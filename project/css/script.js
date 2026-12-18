// نختار النموذج ورسالة النتيجة من الصفحة
const form = document.getElementById("contactForm");
const msg = document.getElementById("formMsg");

// عند الضغط على إرسال
form.addEventListener("submit", function (event) {
  event.preventDefault(); // يمنع تحديث الصفحة
  const name = document.getElementById("name").value;
  msg.textContent = "شكراً " + name + "، وصلت رسالتك بنجاح!";
  form.reset(); // يفرّغ الحقول
});