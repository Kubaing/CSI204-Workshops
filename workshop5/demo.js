// ขั้นตอนที่ 2: สร้างตัวแปรชนิดต่าง ๆ 
let studentName = "อภิวัฒน์ คุณทรัพย์"; // String
let studentAge = 24; // Number
let isGraduated = false; // Boolean [cite: 71]
let scores = [85, 90, 78]; // Array
let student = { id: "65075821", major: "Computer Science" }; // Object [cite: 73]

// ขั้นตอนที่ 4: ทดสอบการแปลงชนิดข้อมูล 
let ageStr = String(studentAge);
let parsedScore = parseFloat("85.5");
let intScore = parseInt("90");

// ส่วนเสริมจากโค้ดตัวอย่างของอาจารย์: คำนวณค่าเฉลี่ยจาก Array 
let totalScore = scores.reduce((sum, score) => sum + score, 0);
let averageScore = (totalScore / scores.length).toFixed(2); // .toFixed(2) คือทศนิยม 2 ตำแหน่ง [cite: 82]

// ขั้นตอนที่ 3: แสดงผลลัพธ์บน console (กด F12 ดูใน Browser DevTools) 
console.log("--- ข้อมูลตัวแปร ---");
console.log("Name:", studentName, "(Type: " + typeof studentName + ")");
console.log("Age:", studentAge, "(Type: " + typeof studentAge + ")");
console.log("Graduated:", isGraduated, "(Type: " + typeof isGraduated + ")");
console.log("Scores:", scores, "(Type: " + typeof scores + ")");
console.log("Student Object:", student, "(Type: " + typeof student + ")");

// ขั้นตอนที่ 3: แสดงผลบนหน้าเว็บ (ส่งข้อมูลกลับไปที่ HTML) 
let htmlOutput = `
    <p><strong>ชื่อ:</strong> ${studentName} (Type: ${typeof studentName})</p>
    <p><strong>อายุ:</strong> ${studentAge} (Type: ${typeof studentAge})</p>
    <p><strong>สถานะจบการศึกษา:</strong> ${isGraduated} (Type: ${typeof isGraduated})</p>
    <p><strong>รหัสนักศึกษา:</strong> ${student.id} - ${student.major}</p>
    <p><strong>คะแนนที่ได้:</strong> ${scores.join(", ")}</p>
    <p><strong>คะแนนเฉลี่ย:</strong> ${averageScore}</p>
    <hr>
    <p><strong>ทดสอบการแปลงข้อมูล:</strong></p>
    <ul>
        <li>แปลงอายุเป็น String: "${ageStr}" (Type: ${typeof ageStr})</li>
        <li>parseFloat("85.5") ได้ค่า: ${parsedScore} (Type: ${typeof parsedScore})</li>
        <li>parseInt("90") ได้ค่า: ${intScore} (Type: ${typeof intScore})</li>
    </ul>
`;

// นำข้อความที่เตรียมไว้ไปแทรกใน div id="output"
document.getElementById("output").innerHTML = htmlOutput;