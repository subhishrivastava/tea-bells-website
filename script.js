/* TEA BELLS — wheel and menu interactions */
(() => {
  const categories = window.TEA_BELLS_MENU || [];
  const wheelTrack = document.getElementById("wheelTrack");
  const shortcuts = document.getElementById("categoryShortcuts");
  const menuSection = document.getElementById("menu");
  const detail = document.getElementById("menuDetail");
  const title = document.getElementById("detailTitle");
  const description = document.getElementById("detailDescription");
  const grid = document.getElementById("menuGrid");
  const back = document.getElementById("backButton");

  const escapeHTML = (value) => String(value).replace(/[&<>"']/g, char => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
  })[char]);

  function openCategory(category) {
    if (!category) return;
    title.textContent = category.name;
    description.textContent = category.description;
    grid.innerHTML = category.items.map(([name, price, info]) => `
      <article class="menu-item">
        <div class="item-heading">
          <h3>${escapeHTML(name)}</h3>
          <span class="item-price">₹${Number.isInteger(Number(price)) ? Number(price) : Number(price).toFixed(2)}</span>
        </div>
        <p>${escapeHTML(info)}</p>
        <span class="veg-tag">● VEGETARIAN</span>
      </article>
    `).join("");
    detail.hidden = false;
    detail.scrollIntoView({behavior:"smooth", block:"start"});
  }

  categories.forEach((category, index) => {
    const angle = index * (360 / categories.length);
    const item = document.createElement("div");
    item.className = "wheel-link-wrap";
    item.style.setProperty("--angle", `${angle}deg`);
    const link = document.createElement("a");
    link.className = "wheel-link";
    link.href = `#${category.slug}`;
    link.textContent = category.name;
    link.setAttribute("aria-label", `Open ${category.name} menu`);
    link.addEventListener("click", event => {
      event.preventDefault();
      openCategory(category);
      history.replaceState(null, "", `#${category.slug}`);
    });
    item.appendChild(link);
    wheelTrack.appendChild(item);

    const shortcut = document.createElement("a");
    shortcut.href = `#${category.slug}`;
    shortcut.textContent = category.name;
    shortcut.addEventListener("click", event => {
      event.preventDefault();
      openCategory(category);
      history.replaceState(null, "", `#${category.slug}`);
    });
    shortcuts.appendChild(shortcut);
  });

  back.addEventListener("click", () => {
    detail.hidden = true;
    history.replaceState(null, "", "#menu");
    menuSection.scrollIntoView({behavior:"smooth", block:"start"});
  });

  // Keep the wheel labels correctly spaced after viewport changes.
  window.addEventListener("resize", () => {
    document.querySelectorAll(".wheel-link-wrap").forEach(item => {
      });
  });

  const intro = document.getElementById("intro");
  if (intro) {
    window.setTimeout(() => intro.remove(), 4700);
  }
})();
