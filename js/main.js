const hamburger = document.querySelector(".hamburger");
const nav = document.querySelector("nav");

hamburger.addEventListener("click", () => {
  nav.classList.toggle("active");
});

const navLinks = document.querySelectorAll("nav a");
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("active");
  });
});

const header = document.querySelector("header");
const scrollTopBtn = document.querySelector(".scroll-top");

window.addEventListener("scroll", () => {
  if (window.scrollY > 60) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }

  if (window.scrollY > 300) {
    scrollTopBtn.classList.add("show");
  } else {
    scrollTopBtn.classList.remove("show");
  }
});

scrollTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0 });
});

const themeToggle = document.querySelector(".theme-toggle");

let theme = localStorage.getItem("theme") || "light";

const applyTheme = () => {
  document.documentElement.setAttribute("data-theme", theme);
  themeToggle.textContent = theme === "dark" ? "☀️" : "🌙";
};

applyTheme();

themeToggle.addEventListener("click", () => {
  theme = theme === "dark" ? "light" : "dark";
  localStorage.setItem("theme", theme);
  applyTheme();
});

const contactForm = document.querySelector("#contact-form");
const formSuccess = document.querySelector(" .form-success");
const fields = ["name", "email", "message"];
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const validators = {
  name: (value) => (value.trim() === "" ? "이름을 입력해주세요." : ""),
  email: (value) => {
    if (value.trim() === "") return "이메일을 입력해주세요.";
    if (!emailPattern.test(value)) return "올바른 이메일 형식이 아닙니다.";
    return "";
  },
  message: (value) => (value.trim() === "" ? "메세지를 입력해주세요." : ""),
};

const validateField = (field) => {
  const input = document.querySelector(`#${field}`);
  const errorEl = document.querySelector(`#${field}-error`);
  const { value } = input;

  const errorMessage = validators[field](value);

  errorEl.textContent = errorMessage;
  input.classList.toggle("invalid", errorMessage !== "");

  return errorMessage === "";
};

fields.forEach((field) => {
  document.querySelector(`#${field}`).addEventListener("input", () => {
    validateField(field);
    formSuccess.textContent = "";
  });
});

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const results = fields.map(validateField);
  const isValid = results.every((result) => result);

  if (isValid) {
    formSuccess.textContent = "메세지가 전송되었습니다. 감사합니다!";
    contactForm.reset();
  }
});

const projectList = document.querySelector("#project-list");
const GITHUB_USERNAME = "gx2un";

let projectState = { status: "loading", repos: [] };

const createCard = ({
  name,
  description,
  html_url,
  language,
  stargazers_count,
}) => `
    <article class="project-card">
        <h3>${name}</h3>
        <p>${description || "설명이 없습니다."}</p>
        <div class="project-meta">
            <span>${language || "기타"}</span>
            <span>⭐ ${stargazers_count}</span>
        </div>
        <a href="${html_url}" target="_blank">GitHub에서 보기 →</a>
    </article>
`;

const renderProjects = () => {
  const { status, repos } = projectState;

  if (status === "loading") {
    projectList.innerHTML = `
            <div class="spinner"></div>
            <p class="status-message">로딩 중...</p>
        `;
    return;
  }

  if (status === "error") {
    projectList.innerHTML = `
            <p class="status-message">프로젝트를 불러올 수 없습니다.</p>
            <button class="btn retry-btn">다시 시도</button>
        `;
    document
      .querySelector(".retry-btn")
      .addEventListener("click", fetchProjects);
    return;
  }

  if (repos.length === 0) {
    projectList.innerHTML =
      '<p class="status-message">표시할 프로젝트가 없습니다.</p>';
    return;
  }

  projectList.innerHTML = repos.map(createCard).join("");
};

const fetchProjects = async () => {
  projectState = { status: "loading", repos: [] };
  renderProjects();

  try {
    const response = await fetch(
      `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated`,
    );

    if (!response.ok) {
      throw new Error(`HTTP 에러: ${response.status}`);
    }

    const data = await response.json();
    projectState = { status: "success", repos: data };
  } catch (error) {
    console.error(error);
    projectState = { status: "error", repos: [] };
  }

  renderProjects();
};

fetchProjects();

// ===== 스크롤 애니메이션 =====
const sections = document.querySelectorAll("section");

// 1. 감시자 만들기: 요소가 화면에 20% 이상 보이면 실행
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.2 },
);

// 2. 모든 섹션에 fade-in을 붙이고 감시 시작
sections.forEach((section) => {
  section.classList.add("fade-in");
  observer.observe(section);
});
