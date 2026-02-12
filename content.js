(() => {
  document.addEventListener("copy", async () => {
    const selection = window.getSelection();
    if (!selection.rangeCount) return;

    const text = selection.toString();
    const rect = selection.getRangeAt(0).getBoundingClientRect();

    const data = await sendMessage(text);

    createTooltip(rect.left + rect.width / 2, rect.top, data);
  });

  async function sendMessage(selectedText) {
    const response = await fetch("http://localhost:3000/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: selectedText }),
    });

    return await response.json();
  }

  function createTooltip(x, y, data) {
    const offset = 10;

    const existing = document.querySelector(".glass-tooltip");
    if (existing) existing.remove();

    const tooltip = document.createElement("div");
    tooltip.className = "glass-tooltip";
    tooltip.innerHTML = `<strong>description:</strong>${data.description || "No description"}`;

    document.body.appendChild(tooltip);

    tooltip.style.left = x - tooltip.offsetWidth / 2 + "px";
    tooltip.style.top = y - tooltip.offsetHeight - offset + "px";

    requestAnimationFrame(() => {
      tooltip.classList.add("show");
    });

    setTimeout(() => {
      tooltip.classList.remove("show");
      tooltip.classList.add("hide");

      setTimeout(() => tooltip.remove(), 250);
    }, 10000);
  }
})();
