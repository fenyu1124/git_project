(() => {
  "use strict";

  // ---------- 主题切换 (深色/浅色) ----------
  const themeToggle = document.getElementById("themeToggle");
  const body = document.body;

  // 检查本地存储或系统偏好
  const savedTheme = localStorage.getItem("portfolio-theme");
  if (savedTheme === "dark") {
    body.classList.add("dark");
  } else if (savedTheme === "light") {
    body.classList.remove("dark");
  } else {
    // 跟随系统
    if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
      body.classList.add("dark");
    }
  }

  themeToggle.addEventListener("click", () => {
    body.classList.toggle("dark");
    const currentTheme = body.classList.contains("dark") ? "dark" : "light";
    localStorage.setItem("portfolio-theme", currentTheme);
  });

  // ---------- 动态版权年份 ----------
  document.getElementById("currentYear").textContent = new Date().getFullYear();

  // ---------- 随机开发者语录 ----------
  const quotes = [
    { text: "先让它在你的机器上跑起来，再让它优雅。", author: "Kent Beck" },
    {
      text: "任何傻瓜都能写出计算机能理解的代码，优秀程序员写出人能理解的代码。",
      author: "Martin Fowler",
    },
    { text: "CSS 是设计系统，不是一堆属性。", author: "Jen Simmons" },
    { text: "持续重构，但别过度设计。", author: "百度" },
    {
      text: "响应式不是‘适配移动端’，而是‘无处不在’。",
      author: "Ethan Marcotte",
    },
  ];

  const quoteText = document.getElementById("quoteText");
  const quoteAuthor = document.getElementById("quoteAuthor");
  const newQuoteBtn = document.getElementById("newQuoteBtn");

  function setRandomQuote() {
    const random = Math.floor(Math.random() * quotes.length);
    const q = quotes[random];
    quoteText.textContent = `“${q.text}”`;
    quoteAuthor.textContent = `— ${q.author}`;
  }
  setRandomQuote();
  newQuoteBtn.addEventListener("click", setRandomQuote);

  // ---------- 数字滚动动画 (关于区域) ----------
  const statNumbers = document.querySelectorAll(".stat-number");
  const animateNumbers = () => {
    statNumbers.forEach((stat) => {
      const target = parseInt(stat.getAttribute("data-count"), 10);
      if (isNaN(target)) return;
      let current = 0;
      const increment = target / 40;
      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          stat.textContent = target;
          clearInterval(timer);
        } else {
          stat.textContent = Math.floor(current);
        }
      }, 20);
    });
  };

  // 使用 Intersection Observer 触发数字动画 (仅一次)
  const statsSection = document.querySelector(".about__stats");
  if (statsSection) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateNumbers();
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 },
    );
    observer.observe(statsSection);
  }

  // ---------- 联系表单验证 & 提交模拟 ----------
  const form = document.getElementById("contactForm");
  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const messageInput = document.getElementById("message");
  const feedbackDiv = document.getElementById("formFeedback");

  const showError = (input, message) => {
    const errorEl = document.querySelector(
      `.error-message[data-for="${input.id}"]`,
    );
    if (errorEl) errorEl.textContent = message;
    input.style.borderColor = "#f87171";
  };
  const clearError = (input) => {
    const errorEl = document.querySelector(
      `.error-message[data-for="${input.id}"]`,
    );
    if (errorEl) errorEl.textContent = "";
    input.style.borderColor = "var(--border-light)";
  };

  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const validateForm = () => {
    let isValid = true;
    const nameVal = nameInput.value.trim();
    const emailVal = emailInput.value.trim();
    const msgVal = messageInput.value.trim();

    if (nameVal === "") {
      showError(nameInput, "姓名不能为空");
      isValid = false;
    } else {
      clearError(nameInput);
    }

    if (emailVal === "") {
      showError(emailInput, "邮箱不能为空");
      isValid = false;
    } else if (!validateEmail(emailVal)) {
      showError(emailInput, "邮箱格式不正确");
      isValid = false;
    } else {
      clearError(emailInput);
    }

    if (msgVal === "") {
      showError(messageInput, "消息内容不能为空");
      isValid = false;
    } else if (msgVal.length < 10) {
      showError(messageInput, "消息至少10个字符");
      isValid = false;
    } else {
      clearError(messageInput);
    }
    return isValid;
  };

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    feedbackDiv.textContent = "";
    feedbackDiv.className = "form-feedback";

    if (!validateForm()) {
      feedbackDiv.textContent = "❌ 请正确填写所有字段";
      feedbackDiv.classList.add("error");
      return;
    }

    // 模拟发送成功
    feedbackDiv.textContent = "✅ 消息已发送 (演示模式)。感谢联系！";
    feedbackDiv.classList.add("success");
    form.reset();
    // 清除可能遗留的红色边框
    [nameInput, emailInput, messageInput].forEach(clearError);
  });

  // 实时清除错误
  [nameInput, emailInput, messageInput].forEach((input) => {
    input.addEventListener("input", () => clearError(input));
  });

  // ---------- 移动端导航简单折叠 (占位交互) ----------
  const mobileToggle = document.getElementById("mobileNavToggle");
  const navList = document.querySelector(".nav__list");
  if (mobileToggle) {
    mobileToggle.addEventListener("click", () => {
      if (navList.style.display === "flex") {
        navList.style.display = "none";
      } else {
        navList.style.display = "flex";
        navList.style.flexDirection = "column";
        navList.style.position = "absolute";
        navList.style.top = "72px";
        navList.style.left = "0";
        navList.style.right = "0";
        navList.style.background = "var(--header-bg)";
        navList.style.backdropFilter = "blur(10px)";
        navList.style.padding = "20px";
        navList.style.gap = "16px";
        navList.style.borderBottom = "1px solid var(--border-light)";
      }
    });
  }
  // 点击链接后自动隐藏 (移动)
  document.querySelectorAll(".nav__link").forEach((link) => {
    link.addEventListener("click", () => {
      if (window.innerWidth <= 768 && navList.style.display === "flex") {
        navList.style.display = "none";
      }
    });
  });

  // 窗口改变时重置移动菜单样式 (简单处理)
  window.addEventListener("resize", () => {
    if (window.innerWidth > 768 && navList) {
      navList.style.display = "";
      navList.style.flexDirection = "";
      navList.style.position = "";
      navList.style.background = "";
    }
  });

  // 平滑滚动（已通过CSS实现，但处理一下hash链接的偏移，防止被header遮挡）
  const hashLinks = document.querySelectorAll('a[href^="#"]');
  hashLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      const href = this.getAttribute("href");
      if (href === "#" || href === "") return;
      const targetEl = document.querySelector(href);
      if (targetEl) {
        e.preventDefault();
        const headerOffset = 80;
        const elementPosition =
          targetEl.getBoundingClientRect().top + window.pageYOffset;
        const offsetPosition = elementPosition - headerOffset;
        window.scrollTo({ top: offsetPosition, behavior: "smooth" });
      }
    });
  });
})();
