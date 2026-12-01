fetch("menu.json")
  .then((r) => r.json())
  .then((items) => {
    const grid = document.getElementById("menu-grid");
    grid.innerHTML = items
      .map((i) => `<article class="card"><h3>${i.name}</h3><p>${i.desc}</p><span class="price">$${i.price.toFixed(2)}</span></article>`)
      .join("");
  })
  .catch(() => {
    document.getElementById("menu-grid").textContent = "Menu unavailable right now.";
  });
