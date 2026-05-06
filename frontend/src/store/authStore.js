import { makeAutoObservable } from "mobx";
import axios from "axios";

class AuthStore {
  token = localStorage.getItem("access") || "";

  constructor() {
    makeAutoObservable(this);
  }

  async login(username, password) {
    const res = await axios.post("http://localhost:8080/login", {
      username,
      password,
    });

    this.token = res.data.access;
    localStorage.setItem("access", res.data.access);
    localStorage.setItem("refresh", res.data.refresh);
  }

  async register(username, password) {
    await axios.post("http://localhost:8080/register", {
      username,
      password,
    });
  }
  logout() {
    this.token = "";
    localStorage.clear();
  }
}

export default new AuthStore();
