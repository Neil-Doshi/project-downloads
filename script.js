const menuButton = document.querySelector(".menu-button");
const navigation = document.querySelector("#site-nav");

menuButton?.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isOpen));
  navigation?.classList.toggle("is-open", !isOpen);
});

navigation?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuButton?.setAttribute("aria-expanded", "false");
    navigation.classList.remove("is-open");
  });
});

document.addEventListener("click", (event) => {
  if (!navigation?.classList.contains("is-open")) return;
  if (navigation.contains(event.target) || menuButton?.contains(event.target)) return;
  menuButton?.setAttribute("aria-expanded", "false");
  navigation.classList.remove("is-open");
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    });
  },
  { threshold: 0.08 }
);

document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

const copyButton = document.querySelector("#copy-hash");
const releaseHash = document.querySelector("#release-hash");

copyButton?.addEventListener("click", async () => {
  if (!releaseHash) return;
  const originalLabel = copyButton.textContent;

  try {
    await navigator.clipboard.writeText(releaseHash.textContent.trim());
    copyButton.textContent = "Copied";
  } catch {
    const range = document.createRange();
    range.selectNodeContents(releaseHash);
    window.getSelection()?.removeAllRanges();
    window.getSelection()?.addRange(range);
    copyButton.textContent = "Selected — press Ctrl+C";
  }

  window.setTimeout(() => {
    copyButton.textContent = originalLabel;
  }, 2200);
});

const year = document.querySelector("#year");
if (year) year.textContent = String(new Date().getFullYear());
