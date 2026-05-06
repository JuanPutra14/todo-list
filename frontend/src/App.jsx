import { useState } from "react";
import Login from "./views/Login";
import Register from "./views/Register";
import Dashboard from "./views/Dashboard";
import TodoPage from "./views/TodoPage";
import Navbar from "./components/Navbar";
import authStore from "./store/authStore";

function App() {
  const [isLogin, setIsLogin] = useState(!!authStore.token);
  const [isRegister, setIsRegister] = useState(false);

  if (!isLogin) {
    if (isRegister) {
      return <Register onSwitch={() => setIsRegister(false)} />;
    }
    return (
      <Login
        onLogin={() => setIsLogin(true)}
        onSwitch={() => setIsRegister(true)}
      />
    );
  }

  return (
    <div>
      <Navbar />
      <div className="p-4 space-y-6">
        <Dashboard />
        <TodoPage />
      </div>
    </div>
  );
}

export default App;
