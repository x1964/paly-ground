    document.getElementById("bookingForm").addEventListener("submit", function(event) {
      event.preventDefault();

      const name = document.getElementById("name").value.trim();
      const phone = document.getElementById("phone").value.trim();
      const date = document.getElementById("date").value;
      const message = document.getElementById("message").value.trim();

      const confirmation = document.getElementById("confirmation");

      if (name === "" || phone === "" || date === "") {
        confirmation.style.display = "block";
        confirmation.style.backgroundColor = "#f8d7da";
        confirmation.style.color = "#721c24";
        confirmation.textContent = "من فضلك املأ جميع الحقول المطلوبة.";
        return;
      }

      confirmation.style.display = "block";
      confirmation.style.backgroundColor = "wheat";
      confirmation.style.color = "black";
      confirmation.innerHTML = `
        ✅ تم الحجز بنجاح!<br><br>
        👤 الاسم: ${name}<br>
        📞 الهاتف: ${phone}<br>
        📅 التاريخ: ${date}<br>
        🕖 الوقت: ${message || "مش متاكد🙃"}<br><br><br>
        🌐 ملعب السلام يتطلع لاستقبالك!
      `;

      // تقدر ترسل البيانات لسيرفر هنا لو عندك باك اند.
      this.reset();
    });