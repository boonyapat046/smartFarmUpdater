// ข้อมูลตั้งต้นของบ่อกุ้ง (ห้ามแก้โค้ดก้อนนี้นะครับ ให้ถือว่าเป็นข้อมูลเดิมในระบบ)
let pondBaseData = {
  pondId: "A-01",
  species: "Macrobrachium",
  weight: 15,
  phLevel: 7.0,
  lastCheck: "10-May-2026"
};

function updatePondData() {
  let newWeightValue = Number(document.getElementById("newWeight").value);
  let newPhValue = Number(document.getElementById("newPh").value);
console.log(pondBaseData);
  let updatedPond = {
    ...pondBaseData,        // 1. เทข้อมูลเดิมทั้งหมดลงมาก่อน
    weight: newWeightValue, // 2. เขียนทับ weight เดิม ด้วยค่าใหม่ที่ดึงมา
    phLevel: newPhValue     // 3. เขียนทับ phLevel เดิม ด้วยค่าใหม่ที่ดึงมา
  };
  let display = document.getElementById("displayArea");
  display.innerHTML = `✅ อัปเดตบ่อ <b>${updatedPond.pondId}</b> สำเร็จ!<br>
                       สายพันธุ์: ${updatedPond.species}<br>
                       น้ำหนักใหม่: <b>${updatedPond.weight}</b> กรัม<br>
                       ค่า pH ล่าสุด: <b>${updatedPond.phLevel}</b>`;
console.log(updatedPond);
}







  // Step 1: ดึงค่าจากช่อง Input (id="newWeight" และ id="newPh") มาเก็บในตัวแปร

  // Step 2: สร้าง Object ใหม่ชื่อ updatedPond 
  // โดยใช้ Spread Operator (...) ก๊อปปี้ pondBaseData มาวาง
  // แล้วเขียนทับค่า weight และ phLevel ด้วยค่าใหม่ที่ดึงมาจาก Step 1

  // Step 3: เอาข้อมูล updatedPond ไปโชว์ใน id="displayArea"
  // (ทริค: ใช้ console.log(updatedPond) เพื่อเช็คในหลังบ้านก่อนก็ได้ครับ)

