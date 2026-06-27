// services/api.js
// Saara fetch logic yahan — ek jagah
// Kal URL change ho toh sirf yahan change karo

const BASE_URL = "https://dummyjson.com";

// todos fetch karne ka function
export const fetchTodos = async () => {
  const response = await fetch(`${BASE_URL}/todos?limit=10`);
  // limit=10 — sirf 10 tasks lo, warna bahut zyada aa jaate hain

  // response.ok = false matlab server ne error diya
  if (!response.ok) {
    throw new Error("Todos fetch nahi ho sake!");
  }

  const data = await response.json();
  // dummyjson ka response aisa hota hai:
  // { todos: [...], total: 150, skip: 0, limit: 10 }

  return data.todos; // sirf todos array return karo
};