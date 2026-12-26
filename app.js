"use strict";
const grid = document.querySelector("#recipes");
const search = document.querySelector("#search");
const category = document.querySelector("#category");
const count = document.querySelector("#count");
const template = document.querySelector("#recipe-template");
const checked = new Map();

for (const cat of [...new Set(RECIPES.map(r => r.category))].sort()) {
  category.add(new Option(cat, cat));
}
function printRecipe(article) {
  article.classList.add("printing");
  document.body.classList.add("print-one");
  window.print();
  article.classList.remove("printing");
  document.body.classList.remove("print-one");
}
function render() {
  const query = search.value.trim().toLowerCase();
  const matches = RECIPES.filter(r => (!category.value || r.category === category.value) &&
    [r.title, r.category, r.note, ...r.ingredients, ...r.directions].join(" ").toLowerCase().includes(query));
  count.textContent = matches.length === 1 ? "1 recipe" : matches.length + " recipes";
  grid.replaceChildren();
  if (!matches.length) {
    const p = document.createElement("p");
    p.className = "empty";
    p.textContent = "No recipes found. Try another search.";
    grid.append(p);
    return;
  }
  for (const r of matches) {
    const article = template.content.firstElementChild.cloneNode(true);
    article.id = r.id;
    article.querySelector(".recipe-category").textContent = r.category;
    article.querySelector("h3").textContent = r.title;
    article.querySelector(".recipe-note").textContent = r.note || "";
    for (const detail of r.details || []) {
      const span = document.createElement("span"); span.textContent = detail;
      article.querySelector(".meta").append(span);
    }
    const state = checked.get(r.id) || new Set();
    checked.set(r.id, state);
    r.ingredients.forEach((ingredient, i) => {
      const li = document.createElement("li");
      const label = document.createElement("label");
      const input = document.createElement("input");
      const span = document.createElement("span");
      input.type = "checkbox";
      input.checked = state.has(i);
      input.addEventListener("change", () => input.checked ? state.add(i) : state.delete(i));
      span.textContent = ingredient;
      label.append(input, span); li.append(label);
      article.querySelector(".ingredients").append(li);
    });
    for (const direction of r.directions) {
      const li = document.createElement("li"); li.textContent = direction;
      article.querySelector(".directions").append(li);
    }
    article.querySelector(".print").addEventListener("click", () => printRecipe(article));
    article.querySelector(".reset").addEventListener("click", () => {
      state.clear(); article.querySelectorAll('input[type="checkbox"]').forEach(input => { input.checked = false; });
    });
    grid.append(article);
  }
}
search.addEventListener("input", render);
category.addEventListener("change", render);
render();
