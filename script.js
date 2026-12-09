document.addEventListener("DOMContentLoaded", () => {
  "use strict";

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  const toast = $("#toast");
  let toastTimer = null;
  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove("show"), 2600);
  }

  // Theme toggle: class is applied to BODY and saved for the next visit.
  const themeToggle = $("#themeToggle");
  function applyTheme(theme) {
    const isDark = theme === "dark";
    document.body.classList.toggle("dark", isDark);
    if (themeToggle) {
      themeToggle.textContent = isDark ? "☀️" : "🌙";
      themeToggle.setAttribute("aria-label", isDark ? "เปลี่ยนเป็นธีมสว่าง" : "เปลี่ยนเป็นธีมมืด");
      themeToggle.title = isDark ? "เปลี่ยนเป็นธีมสว่าง" : "เปลี่ยนเป็นธีมมืด";
    }
  }
  let savedTheme = "light";
  try { savedTheme = localStorage.getItem("pp-portfolio-theme") || "light"; } catch (_) {}
  applyTheme(savedTheme);
  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const nextTheme = document.body.classList.contains("dark") ? "light" : "dark";
      applyTheme(nextTheme);
      try { localStorage.setItem("pp-portfolio-theme", nextTheme); } catch (_) {}
      showToast(nextTheme === "dark" ? "เข้าสู่โหมดกลางคืนแล้ว 🌙" : "กลับสู่โหมดพาสเทลแล้ว ☀️");
    });
  }

  // Mobile navigation.
  const nav = $("#mainNav");
  const menuToggle = $("#menuToggle");
  if (menuToggle && nav) {
    menuToggle.addEventListener("click", () => {
      const opened = nav.classList.toggle("open");
      menuToggle.textContent = opened ? "✕" : "☰";
      menuToggle.setAttribute("aria-expanded", String(opened));
    });
  }
  const navLinks = $$(".nav-link");
  navLinks.forEach(link => link.addEventListener("click", () => {
    navLinks.forEach(item => item.classList.remove("active"));
    link.classList.add("active");
    if (nav) nav.classList.remove("open");
    if (menuToggle) {
      menuToggle.textContent = "☰";
      menuToggle.setAttribute("aria-expanded", "false");
    }
  }));

  // Scroll progress and active section.
  const progressFill = $("#progressFill");
  const progressNote = $("#progressNote");
  const sections = $$("main section[id]");
  function updateProgress() {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const percent = scrollable <= 0 ? 100 : Math.min(100, Math.max(3, Math.round((window.scrollY / scrollable) * 97 + 3)));
    if (progressFill) progressFill.style.width = percent + "%";
    if (progressNote) progressNote.textContent = percent >= 100 ? "ประวัติสำรวจครบ 100% 🎉" : `กำลังสำรวจประวัติ ${percent}%`;
  }
  window.addEventListener("scroll", updateProgress, { passive: true });
  window.addEventListener("resize", updateProgress);
  updateProgress();

  if ("IntersectionObserver" in window && sections.length) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const current = "#" + entry.target.id;
        navLinks.forEach(link => link.classList.toggle("active", link.getAttribute("href") === current));
      });
    }, { rootMargin: "-25% 0px -60% 0px", threshold: 0 });
    sections.forEach(section => observer.observe(section));
  }

  // Buttons and small interactions.
  const helloBtn = $("#helloBtn");
  if (helloBtn) helloBtn.addEventListener("click", () => showToast("สวัสดีครับ! ขอบคุณที่แวะมาเยี่ยมชมเว็บของพีพี 👋"));

  const topBtn = $("#topBtn");
  if (topBtn) {
    window.addEventListener("scroll", () => topBtn.classList.toggle("show", window.scrollY > 450), { passive: true });
    topBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  }

  const fortunes = [
    "วันนี้มีเกณฑ์ได้เจอเรื่องดี ๆ แต่ระวังเปิดเว็บแล้วลืมทำการบ้าน 😂",
    "ดวงด้านเทคโนโลยีพุ่งแรง มีโอกาสแก้บั๊กได้ก่อนหมดวัน!",
    "โชคลาภกำลังมาในรูปแบบของงานที่ส่งทันเวลา ✨",
    "วันนี้เหมาะกับการเรียนรู้สิ่งใหม่ และพักสายตาจากหน้าจอบ้างนะ",
    "ระดับความปัง 999/10 ขอให้ทุกอย่างราบรื่นครับ 🌈",
    "จักรวาลบอกว่า... อย่าลืมกดบันทึกงานก่อนปิดโปรแกรม!"
  ];
  const fortuneBtn = $("#fortuneBtn");
  if (fortuneBtn) fortuneBtn.addEventListener("click", () => {
    const fortuneText = $("#fortuneText");
    if (fortuneText) fortuneText.textContent = fortunes[Math.floor(Math.random() * fortunes.length)];
  });

  // PP888 banners open the user's local image: images/sas.jpg
  const modal = $("#sasModal");
  const closeModalButton = $("#modalClose");
  function openSasModal() {
    if (!modal) return;
    modal.classList.add("show");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    if (closeModalButton) closeModalButton.focus();
  }
  function closeSasModal() {
    if (!modal) return;
    modal.classList.remove("show");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }
  $$("[data-open-sas]").forEach(button => button.addEventListener("click", openSasModal));
  if (closeModalButton) closeModalButton.addEventListener("click", closeSasModal);
  if (modal) {
    modal.addEventListener("click", event => {
      if (event.target === modal) closeSasModal();
    });
  }
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeSasModal();
  });
});
