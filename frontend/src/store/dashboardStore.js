import { makeAutoObservable, runInAction } from "mobx";
import api from "../service/api";
class DashboardStore {
  stats = {
    pending: 0,
    done: 0,
    overdue: 0,
  };

  loading = false;

  constructor() {
    makeAutoObservable(this);
  }

  async fetch() {
    this.loading = true;

    try {
      const res = await api.get("/stats");

      runInAction(() => {
        this.stats = {
          pending: res.data?.pending || 0,
          done: res.data?.done || 0,
          overdue: res.data?.overdue || 0,
        };
      });
    } catch (err) {
      console.error("ERROR FETCH STATS:", err);
    } finally {
      runInAction(() => {
        this.loading = false;
      });
    }
  }
}

export default new DashboardStore();
