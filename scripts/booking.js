function isNotNull(value) {
  return value !== null && value.trim() !== "";
}

function isValidEmail(email) {
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailPattern.test(email.trim());
}

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("form_reservation");

  if (!form) {
    return;
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("name")?.value.trim() || "";
    const contact = document.getElementById("contact")?.value.trim() || "";
    const email = document.getElementById("email")?.value.trim() || "";
    const age = document.getElementById("age")?.value.trim() || "";
    const workout = document.getElementById("list_workouts")?.value || "";
    const selectedDate = document.getElementById("list_date")?.value || "";
    const time = document.getElementById("list_time")?.value || "";
    const experience = document.querySelector('input[name="experience"]:checked')?.value || "";
    const confirmation = document.getElementById("confirmation")?.checked;

    if (!isNotNull(name) || !isNotNull(contact)) {
      alert("ชื่อ–นามสกุล และหมายเลขโทรศัพท์ ห้ามเป็นค่าว่าง");
      return;
    }

    if (!isNotNull(email) || !isValidEmail(email)) {
      alert("Email ห้ามเป็นค่าว่าง และต้องอยู่ในรูปแบบ Email ที่ถูกต้อง");
      return;
    }

    const ageNumber = Number(age);
    if (!age || Number.isNaN(ageNumber) || ageNumber < 15 || ageNumber > 100) {
      alert("กรุณากรอกอายุระหว่าง 15 ถึง 100 ปี");
      return;
    }

    if (!workout || !selectedDate || !time || !experience) {
      alert("กรุณาเลือกคลาสออกกำลังกาย, วันที่, ช่วงเวลา และระดับประสบการณ์ก่อนส่งแบบฟอร์ม");
      return;
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const chosenDate = new Date(selectedDate + "T00:00:00");
    if (chosenDate < today) {
      alert("กรุณาเลือกวันที่ปัจจุบันหรือวันที่ในอนาคต");
      return;
    }

    if (!confirmation) {
      alert("กรุณายืนยันข้อมูลและรับทราบว่าการส่งแบบฟอร์มยังไม่ถือเป็นการยืนยันสิทธิ์เข้าเรียน");
      return;
    }

    alert("ส่งฟอร์มสำเร็จ");
    form.reset();
  });
});