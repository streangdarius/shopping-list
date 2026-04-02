const form = document.getElementById("form");
const input = document.getElementById("input");
const list = document.getElementById("list");
const sortUp = document.getElementById("sortUp");
const sortDown = document.getElementById("sortDown");

async function renderItems(items) {
  list.innerHTML = "";
  for (const item of items) {
    const itemElement = document.createElement("li");
    itemElement.innerText = item.name;

    if (item.bought) {
      itemElement.innerHTML = `${item.name} <i class="fas fa-check"></i>`;
    }

    // Left-Click: toggle bought
    itemElement.addEventListener("click", async () => {
      const updated = await mockApi.toggleBought(item.id);
      item.bought = updated.bought;
      if (item.bought) {
        itemElement.innerHTML = `${item.name} <i class="fas fa-check"></i>`;
      } else {
        itemElement.innerText = item.name;
      }
    });

    // Right-Click: delete item
    itemElement.addEventListener("contextmenu", async (e) => {
      e.preventDefault();
      await mockApi.deleteItem(item.id);
      itemElement.remove();
    });

    list.appendChild(itemElement);
  }
}

async function init() {
  const items = await mockApi.getItems();
  renderItems(items);
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const itemText = input.value.trim();
  if (!itemText) return;
  input.value = "";
  await mockApi.addItem(itemText);
  const items = await mockApi.getItems();
  renderItems(items);
});

sortUp.addEventListener("click", async () => {
  const items = await mockApi.sortItems("asc");
  renderItems(items);
});

sortDown.addEventListener("click", async () => {
  const items = await mockApi.sortItems("desc");
  renderItems(items);
});

init();
