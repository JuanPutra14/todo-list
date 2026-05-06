import { makeAutoObservable, runInAction } from "mobx";
import api from "../service/api";
import dashboardStore from "./dashboardStore";

class TodoStore {
  todos = [];
  page = 1;

  filter = {
    status: "",
    start_date: "",
    end_date: "",
  };

  constructor() {
    makeAutoObservable(this);
  }

  async fetch() {
    const res = await api.get("/todos", {
      params: {
        page: this.page,
        ...this.filter,
      },
    });

    runInAction(() => {
      this.todos = Array.isArray(res.data) ? res.data : [];
    });
  }

  async add(task, due_date) {
    const res = await api.post("/create", { task, due_date });

    runInAction(() => {
      // reset ke halaman 1 biar keliatan
      this.page = 1;

      this.todos.unshift({
        id: res.data.id, // pastikan backend kirim id
        task,
        due_date,
        status: "pending",
      });
    });
    dashboardStore.fetch();
  }

  async toggle(id) {
    await api.get(`/toggle?id=${id}`);

    runInAction(() => {
      const t = this.todos.find((x) => x.id === id);
      if (t) {
        t.status = t.status === "done" ? "pending" : "done";
      }
    });
    dashboardStore.fetch();
  }

  async delete(id) {
    await api.get(`/delete?id=${id}`);

    runInAction(() => {
      this.todos = this.todos.filter((t) => t.id !== id);
    });
    dashboardStore.fetch();
  }

  setFilter(key, value) {
    this.filter[key] = value;
    this.fetch();
  }

  setPage(p) {
    if (p < 1) return;
    this.page = p;
    this.fetch();
  }
}

export default new TodoStore();
