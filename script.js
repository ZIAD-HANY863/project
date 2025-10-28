const startBtn = document.getElementById("startBtn");
const addSubjectBtn = document.getElementById("addSubjectBtn");
const generateBtn = document.getElementById("generateSchedule");
const backBtn = document.getElementById("backBtn");
const resetBtn = document.getElementById("resetBtn");
const subjectList = document.getElementById("subjectList");
const scheduleList = document.getElementById("scheduleList");
const motivation = document.getElementById("motivation");
const userNameInput = document.getElementById("userName");

const startScreen = document.getElementById("start-screen");
const subjectsScreen = document.getElementById("subjects-screen");
const scheduleScreen = document.getElementById("schedule-screen");

let subjects = JSON.parse(localStorage.getItem("subjects")) || [];
let userName = localStorage.getItem("userName") || "";

// شاشة البداية
startBtn.onclick = () => {
  const name = userNameInput.value.trim();
  if (!name) return alert("اكتب اسمك أولاً 😊");
  userName = name;
  localStorage.setItem("userName", userName);

  startScreen.classList.remove("active");
  subjectsScreen.classList.add("active");
  displaySubjects();
};

// إضافة مادة
addSubjectBtn.onclick = () => {
  const name = document.getElementById("subjectName").value.trim();
  const hours = document.getElementById("studyHours").value.trim();

  if (name && hours > 0) {
    subjects.push({ name, hours });
    localStorage.setItem("subjects", JSON.stringify(subjects));
    displaySubjects();
    document.getElementById("subjectName").value = "";
    document.getElementById("studyHours").value = "";
  } else {
    alert("من فضلك أدخل اسم المادة وعدد الساعات ✅");
  }
};

// عرض المواد
function displaySubjects() {
  subjectList.innerHTML = "";
  subjects.forEach((subj, i) => {
    let li = document.createElement("li");
    li.innerHTML = `${subj.name} - ${subj.hours} س 
    <button class="delete-btn" onclick="deleteSubject(${i})">✖</button>`;
    subjectList.appendChild(li);
  });
}

// حذف مادة
function deleteSubject(index) {
  subjects.splice(index, 1);
  localStorage.setItem("subjects", JSON.stringify(subjects));
  displaySubjects();
}

// إنشاء الجدول
generateBtn.onclick = () => {
  if (subjects.length === 0) return alert("أضف مواد أولاً!");
  subjectsScreen.classList.remove("active");
  scheduleScreen.classList.add("active");

  scheduleList.innerHTML = "";
  subjects.forEach((s) => {
    const div = document.createElement("div");
    div.innerHTML = `📘 <b>${s.name}</b> - ${s.hours} ساعة`;
    scheduleList.appendChild(div);
  });

  const messages = [
    `👏 ممتاز يا ${userName}! استمر في التنظيم.`,
    `💪 ${userName}، كل دقيقة تقربك من حلمك!`,
    `🌟 ${userName}، التنظيم سر النجاح.`,
    `🔥 استمر يا ${userName}، الطريق للنجاح بدأ!`
  ];
  motivation.textContent = messages[Math.floor(Math.random() * messages.length)];
};

// زر الرجوع
backBtn.onclick = () => {
  scheduleScreen.classList.remove("active");
  subjectsScreen.classList.add("active");
};

// زر إعادة التعيين
resetBtn.onclick = () => {
  if (confirm("هل أنت متأكد من مسح جميع المواد؟")) {
    subjects = [];
    localStorage.removeItem("subjects");
    displaySubjects();
  }
};
