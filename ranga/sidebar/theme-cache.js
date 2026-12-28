const rangaTheme = document.getElementById("ranga-theme");
rangaTheme.textContent = localStorage.getItem("ranga-theme") ?? "";
new MutationObserver(() => {
  if (rangaTheme.textContent) localStorage.setItem("ranga-theme", rangaTheme.textContent);
}).observe(rangaTheme, { childList: true, characterData: true, subtree: true });
