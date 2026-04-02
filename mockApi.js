// Mock server API - simulates async REST endpoints with in-memory storage

const db = {
  items: [
    { id: 1, name: "Milk", bought: false },
    { id: 2, name: "Eggs", bought: false },
    { id: 3, name: "Bread", bought: false },
  ],
  nextId: 4,
};

function delay(ms = 100) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

const mockApi = {
  async getItems() {
    await delay();
    return [...db.items];
  },

  async addItem(name) {
    await delay();
    const item = { id: db.nextId++, name, bought: false };
    db.items.push(item);
    return item;
  },

  async deleteItem(id) {
    await delay();
    const index = db.items.findIndex((item) => item.id === id);
    if (index === -1) throw new Error("Item not found");
    db.items.splice(index, 1);
  },

  async toggleBought(id) {
    await delay();
    const item = db.items.find((item) => item.id === id);
    if (!item) throw new Error("Item not found");
    item.bought = !item.bought;
    return item;
  },

  async sortItems(direction) {
    await delay();
    db.items.sort((a, b) => a.name.localeCompare(b.name));
    if (direction === "desc") db.items.reverse();
    return [...db.items];
  },
};
