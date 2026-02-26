// --- Navigation Logic ---
document.addEventListener("DOMContentLoaded", () => {
  const navButtons = document.querySelectorAll(".nav-item");
  const pages = document.querySelectorAll(".page");

  navButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      // Update active button
      navButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      // Show corresponding page
      const targetId = btn.getAttribute("data-page");
      pages.forEach((p) => p.classList.remove("active"));
      document.getElementById(targetId).classList.add("active");

      // If navigating to tests, reset view to folders
      if (targetId === "tests") {
        showView("test-folders-view");
      }

      // Close mobile menu if open
      const nav = document.querySelector(".main-nav");
      if (nav.classList.contains("active")) {
        nav.classList.remove("active");
      }

      window.scrollTo(0, 0);
    });
  });

  // Mobile menu toggle
  const mobileBtn = document.querySelector(".mobile-menu-btn");
  const nav = document.querySelector(".main-nav");
  if (mobileBtn) {
    mobileBtn.addEventListener("click", () => {
      nav.classList.toggle("active");
    });
  }
});

// Helper for programmatic navigation
function navigateTo(pageId) {
  const btn = document.querySelector(`.nav-item[data-page="${pageId}"]`);
  if (btn) btn.click();
}

// --- Tests Section Logic ---

// Mock data for tests
const testsData = {
  "12-15": [
    {
      id: "t1",
      title: "Вектор інтересів",
      icon: "fa-compass",
      time: "~15 хв",
      desc: "Визначає здібності та схильності дитини.",
      purpose:
        "Допомагає виявити природні таланти підлітка та сфери, де він зможе досягти найбільшого успіху.",
      result:
        "Детальний звіт зі списком рекомендованих гуртків, профільних класів та загальних напрямків розвитку.",
    },
    {
      id: "t2",
      title: "Тип мислення",
      icon: "fa-brain",
      time: "~10 хв",
      desc: "Гуманітарій чи технар?",
      purpose:
        "Аналіз способу сприйняття інформації, логіки та вирішення нестандартних завдань.",
      result:
        "Рекомендації щодо підходу до навчання та найкомфортніших методів засвоєння матеріалу.",
    },
  ],
  "15-18": [
    {
      id: "t3",
      title: "Проф-Орієнтир",
      icon: "fa-route",
      time: "~25 хв",
      desc: "Вибір професії та майбутнього ВНЗ.",
      purpose:
        "Глибокий аналіз інтересів та компетенцій для старшокласників, що стоять перед вибором майбутньої професії.",
      result:
        "Перелік найбільш відповідних професій з урахуванням сучасного ринку праці та сильних сторін підлітка.",
    },
    {
      id: "t4",
      title: "Кар'єрний потенціал",
      icon: "fa-chart-bar",
      time: "~20 хв",
      desc: "Лідерство і робота в команді.",
      purpose:
        "Визначення соціальної ролі в колективі, лідерських якостей та здатності до колаборації.",
      result:
        "Поради щодо розвитку soft skills (гнучких навичок) для успішного старту кар'єри.",
    },
  ],
  parents: [
    {
      id: "t5",
      title: "Стиль виховання",
      icon: "fa-hands-holding-child",
      time: "~15 хв",
      desc: "Аналіз взаємодії з дитиною.",
      purpose:
        "Допомогти батькам зрозуміти, як їхній стиль спілкування впливає на самостійність та вибір дитини.",
      result:
        "Практичні поради щодо покращення підтримки підлітка у період стресу перед вступом.",
    },
  ],
};

let currentTest = null;
let currentFolder = null;

function showView(viewId) {
  document
    .querySelectorAll(".test-view")
    .forEach((v) => v.classList.remove("active"));
  document.getElementById(viewId).classList.add("active");
}

function openFolder(folderId) {
  const tests = testsData[folderId];
  if (!tests) {
    alert("Ця категорія поки що у розробці!");
    return;
  }

  currentFolder = folderId;
  const container = document.getElementById("tests-container");
  container.innerHTML = ""; // clear

  let folderName = "";
  if (folderId === "12-15") folderName = "Тести: Від 12 до 15 років";
  if (folderId === "15-18") folderName = "Тести: Від 15 до 18 років";
  if (folderId === "parents") folderName = "Тести: Для батьків";

  document.getElementById("current-folder-title").innerText = folderName;

  tests.forEach((test) => {
    const card = document.createElement("div");
    card.className = "test-icon-card";
    card.innerHTML = `
            <i class="fas ${test.icon}"></i>
            <h4>${test.title}</h4>
            <p class="small-desc">${test.desc}</p>
        `;
    card.onclick = () => openTestDescription(test);
    container.appendChild(card);
  });

  showView("test-list-view");
}

function openTestDescription(test) {
  currentTest = test;
  document.getElementById("desc-icon").className = `fas ${test.icon}`;
  document.getElementById("desc-title").innerText = test.title;
  document.getElementById("desc-purpose").innerText = test.purpose;
  document.getElementById("desc-result").innerText = test.result;
  document.getElementById("desc-time").innerText = test.time;

  showView("test-desc-view");
}

function startTest() {
  document.getElementById("active-test-title").innerText =
    `Проходження тесту: "${currentTest.title}"`;
  // reset progress for demo
  document.querySelector(".progress-fill").style.width = "10%";

  showView("test-active-view");

  // Simulate some real progress animation
  setTimeout(() => {
    document.querySelector(".progress-fill").style.width = "30%";
  }, 1000);
}

function fakeFinishTest() {
  // Simulate finishing the test
  document.querySelector(".progress-fill").style.width = "100%";
  setTimeout(() => {
    showView("test-finish-view");
  }, 500);
}
