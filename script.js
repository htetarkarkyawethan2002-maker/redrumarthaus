const menuToggle = document.querySelector(".menu-toggle");
const primaryNavigation = document.querySelector("#primary-navigation");
const detailDialog = document.querySelector(".detail-dialog");
const detailTitle = document.querySelector("#detail-title");
const detailKicker = document.querySelector("#detail-kicker");
const detailDescription = document.querySelector("#detail-description");
const detailImage = document.querySelector("#detail-image");
const dialogClose = document.querySelector(".dialog-close");

menuToggle?.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "Open navigation" : "Close navigation");
  primaryNavigation?.classList.toggle("is-open", !isExpanded);
});

primaryNavigation?.addEventListener("click", (event) => {
  if (!(event.target instanceof HTMLAnchorElement)) return;

  menuToggle?.setAttribute("aria-expanded", "false");
  menuToggle?.setAttribute("aria-label", "Open navigation");
  primaryNavigation.classList.remove("is-open");
});

document.querySelectorAll("[data-detail-title]").forEach((trigger) => {
  trigger.addEventListener("click", () => {
    if (!(detailDialog instanceof HTMLDialogElement)) return;
    if (!(detailTitle instanceof HTMLElement)) return;
    if (!(detailKicker instanceof HTMLElement)) return;
    if (!(detailDescription instanceof HTMLElement)) return;
    if (!(detailImage instanceof HTMLImageElement)) return;

    detailTitle.textContent = trigger.dataset.detailTitle ?? "";
    detailKicker.textContent = trigger.dataset.detailKicker ?? "";
    detailDescription.textContent = trigger.dataset.detailDescription ?? "";
    detailImage.src = trigger.dataset.detailImage ?? "";
    detailImage.alt = trigger.dataset.detailAlt ?? "";
    detailDialog.showModal();
  });
});

dialogClose?.addEventListener("click", () => {
  if (detailDialog instanceof HTMLDialogElement) detailDialog.close();
});

detailDialog?.addEventListener("click", (event) => {
  if (event.target !== detailDialog) return;
  if (detailDialog instanceof HTMLDialogElement) detailDialog.close();
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape" || !(detailDialog instanceof HTMLDialogElement) || !detailDialog.open) return;
  event.preventDefault();
  detailDialog.close();
});

document.querySelectorAll("[data-preview-form]").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const status = form.querySelector(".form-status");
    if (status) {
      status.textContent = "This is a preview. The form does not send messages or subscribe anyone yet.";
    }
  });
});
