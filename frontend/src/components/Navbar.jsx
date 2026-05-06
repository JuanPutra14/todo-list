import authStore from "../store/authStore";

const Navbar = () => {
  return (
    <div className="flex justify-between p-4 bg-gray-800 text-white">
      <h1>Todo App</h1>
      <button onClick={() => authStore.logout()}>Logout</button>
    </div>
  );
};

export default Navbar;
