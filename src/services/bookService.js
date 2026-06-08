import api from "./api";
import {
  books as mockBooks,
  subjects as mockSubjects,
  stats as mockStats,
  featuredBooks,
  recentBooks,
  recentUploads,
} from "../data/mockData";

// Toggle this to `false` once a real backend is wired up.
const USE_MOCK = true;

const delay = (ms = 400) => new Promise((r) => setTimeout(r, ms));

// In-memory store so admin add/edit/delete works during the mock phase.
let store = [...mockBooks];

export const bookService = {
  async getBooks({ search = "", subject = "", availability = "all", page = 1, pageSize = 9 } = {}) {
    if (USE_MOCK) {
      await delay();
      let result = [...store];

      if (search) {
        const q = search.toLowerCase();
        result = result.filter(
          (b) =>
            b.title.toLowerCase().includes(q) ||
            b.author.toLowerCase().includes(q) ||
            b.isbn.toLowerCase().includes(q)
        );
      }
      if (subject) result = result.filter((b) => b.subject === subject);
      if (availability === "available") result = result.filter((b) => b.availableCopies > 0);
      if (availability === "unavailable") result = result.filter((b) => b.availableCopies === 0);

      const total = result.length;
      const start = (page - 1) * pageSize;
      const items = result.slice(start, start + pageSize);
      return { items, total, page, pageSize, totalPages: Math.ceil(total / pageSize) || 1 };
    }

    const { data } = await api.get("/books", {
      params: { search, subject, availability, page, pageSize },
    });
    return data;
  },

  async getFeatured() {
    if (USE_MOCK) {
      await delay(250);
      return featuredBooks;
    }
    const { data } = await api.get("/books/featured");
    return data;
  },

  async getRecent() {
    if (USE_MOCK) {
      await delay(250);
      return recentBooks;
    }
    const { data } = await api.get("/books/recent");
    return data;
  },

  async getSubjects() {
    if (USE_MOCK) {
      await delay(200);
      return mockSubjects;
    }
    const { data } = await api.get("/subjects");
    return data;
  },

  async getStats() {
    if (USE_MOCK) {
      await delay(200);
      return mockStats;
    }
    const { data } = await api.get("/stats");
    return data;
  },

  async addBook(book) {
    if (USE_MOCK) {
      await delay(300);
      const newBook = { ...book, id: Date.now() };
      store = [newBook, ...store];
      return newBook;
    }
    const { data } = await api.post("/books", book);
    return data;
  },

  async updateBook(id, updates) {
    if (USE_MOCK) {
      await delay(300);
      store = store.map((b) => (b.id === id ? { ...b, ...updates } : b));
      return store.find((b) => b.id === id);
    }
    const { data } = await api.put(`/books/${id}`, updates);
    return data;
  },

  async deleteBook(id) {
    if (USE_MOCK) {
      await delay(300);
      store = store.filter((b) => b.id !== id);
      return { ok: true };
    }
    const { data } = await api.delete(`/books/${id}`);
    return data;
  },

  // Bulk import parsed XLSX rows
  async bulkImport(rows) {
    if (USE_MOCK) {
      await delay(600);
      const imported = rows.map((r, i) => ({ id: Date.now() + i, ...r }));
      store = [...imported, ...store];
      return { ok: true, count: imported.length };
    }
    const { data } = await api.post("/books/import", { rows });
    return data;
  },

  async getRecentUploads() {
    if (USE_MOCK) {
      await delay(200);
      return recentUploads;
    }
    const { data } = await api.get("/uploads/recent");
    return data;
  },
};

export default bookService;
