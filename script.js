const revealItems = document.querySelectorAll(".reveal, .skills-panel");
const projectDialog = document.querySelector(".project-dialog");
const dialogTitle = document.querySelector("#dialog-title");
const dialogDescription = document.querySelector(".dialog-description");
const closeDialogButton = document.querySelector(".dialog-close");

document.querySelectorAll(".skill").forEach((skill) => {
  const level = Number(skill.dataset.level);
  if (Number.isFinite(level) && level >= 0 && level <= 100) {
    skill.style.setProperty("--level", `${level}%`);
  }
});

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.16 });

  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

document.querySelectorAll(".project-open").forEach((button) => {
  button.addEventListener("click", () => {
    dialogTitle.textContent = button.dataset.title;
    dialogDescription.textContent = button.dataset.description;

    if (typeof projectDialog.showModal === "function") {
      projectDialog.showModal();
    } else {
      projectDialog.setAttribute("open", "");
    }
  });
});

closeDialogButton.addEventListener("click", () => {
  if (typeof projectDialog.close === "function") {
    projectDialog.close();
  } else {
    projectDialog.removeAttribute("open");
  }
});

projectDialog.addEventListener("click", (event) => {
  if (event.target === projectDialog && typeof projectDialog.close === "function") {
    projectDialog.close();
  }
});