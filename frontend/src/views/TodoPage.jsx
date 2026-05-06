import { observer } from "mobx-react-lite";
import todoStore from "../store/todoStore";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const TodoPage = observer(() => {
  const [taskInput, setTaskInput] = useState("");
  const [dateInput, setDateInput] = useState("");

  useEffect(() => {
    todoStore.fetch();
  }, []);

  const handleAdd = () => {
    if (!taskInput.trim()) return;
    todoStore.add(taskInput, dateInput);
    setTaskInput("");
    setDateInput("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleAdd();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6 md:p-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-4xl mx-auto"
      >
        {/* Header */}
        <div className="mb-8">
          <motion.h1
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-4xl font-bold text-slate-800 mb-2"
          >
            Task Manager
          </motion.h1>
          <p className="text-slate-500">Kelola tugas harianmu dengan efisien</p>
        </div>

        {/* Input Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-2xl shadow-lg p-6 mb-6 border border-slate-100"
        >
          <div className="flex flex-col md:flex-row gap-3">
            <div className="flex-1 relative">
              <input
                value={taskInput}
                onChange={(e) => setTaskInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Apa yang perlu dikerjakan?"
                className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-blue-500 focus:outline-none transition-colors bg-slate-50 focus:bg-white"
              />
              {taskInput && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute right-3 top-3 text-green-500"
                >
                  ✓
                </motion.span>
              )}
            </div>
            <input
              type="date"
              value={dateInput}
              onChange={(e) => setDateInput(e.target.value)}
              className="px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-blue-500 focus:outline-none bg-slate-50 focus:bg-white text-slate-600"
            />
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleAdd}
              className="bg-gradient-to-r from-blue-600 to-blue-500 text-white px-8 py-3 rounded-xl font-semibold shadow-lg shadow-blue-200 hover:shadow-xl transition-shadow"
            >
              + Tambah
            </motion.button>
          </div>
        </motion.div>

        {/* Filter Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-xl shadow-sm border border-slate-100 p-4 mb-6 flex flex-wrap gap-3 items-center"
        >
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-slate-500">Status:</span>
            <select
              onChange={(e) => todoStore.setFilter("status", e.target.value)}
              className="px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 text-sm focus:border-blue-500 focus:outline-none"
            >
              <option value="">Semua</option>
              <option value="pending">Pending</option>
              <option value="done">Selesai</option>
            </select>
          </div>

          <div className="h-6 w-px bg-slate-200 hidden md:block" />

          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-slate-500">Dari:</span>
            <input
              type="date"
              onChange={(e) =>
                todoStore.setFilter("start_date", e.target.value)
              }
              className="px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 text-sm focus:border-blue-500 focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-slate-500">Sampai:</span>
            <input
              type="date"
              onChange={(e) => todoStore.setFilter("end_date", e.target.value)}
              className="px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 text-sm focus:border-blue-500 focus:outline-none"
            />
          </div>
        </motion.div>

        {/* Task List */}
        <div className="space-y-3">
          <AnimatePresence mode="popLayout">
            {(todoStore.todos || []).map((t, index) => (
              <motion.div
                key={t.id}
                layout
                initial={{ opacity: 0, x: -20, scale: 0.9 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{
                  opacity: 0,
                  x: 20,
                  scale: 0.9,
                  transition: { duration: 0.2 },
                }}
                transition={{ delay: index * 0.05 }}
                whileHover={{
                  scale: 1.01,
                  boxShadow: "0 10px 30px -10px rgba(0,0,0,0.1)",
                }}
                className="bg-white rounded-xl p-4 shadow-sm border border-slate-100 flex items-center justify-between group cursor-pointer"
              >
                <div
                  className="flex items-center gap-4 flex-1"
                  onClick={() => todoStore.toggle(t.id)}
                >
                  <motion.div
                    whileTap={{ scale: 0.9 }}
                    className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
                      t.status === "done"
                        ? "bg-green-500 border-green-500"
                        : "border-slate-300 group-hover:border-blue-400"
                    }`}
                  >
                    {t.status === "done" && (
                      <motion.svg
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        className="w-4 h-4 text-white"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={3}
                          d="M5 13l4 4L19 7"
                        />
                      </motion.svg>
                    )}
                  </motion.div>

                  <div className="flex-1">
                    <p
                      className={`font-medium transition-all ${
                        t.status === "done"
                          ? "line-through text-slate-400"
                          : "text-slate-700"
                      }`}
                    >
                      {t.task}
                    </p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs text-slate-400 flex items-center gap-1">
                        <svg
                          className="w-3 h-3"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                          />
                        </svg>
                        {t.due_date || "Tanpa tanggal"}
                      </span>
                      <span
                        className={`text-xs px-2 py-0.5 rounded-full ${
                          t.status === "done"
                            ? "bg-green-100 text-green-600"
                            : "bg-amber-100 text-amber-600"
                        }`}
                      >
                        {t.status === "done" ? "Selesai" : "Pending"}
                      </span>
                    </div>
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.2, rotate: 90 }}
                  whileTap={{ scale: 0.8 }}
                  onClick={(e) => {
                    e.stopPropagation();
                    todoStore.delete(t.id);
                  }}
                  className="text-slate-300 hover:text-red-500 p-2 rounded-lg hover:bg-red-50 transition-colors"
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                    />
                  </svg>
                </motion.button>
              </motion.div>
            ))}
          </AnimatePresence>

          {(!todoStore.todos || todoStore.todos.length === 0) && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12 text-slate-400"
            >
              <div className="text-6xl mb-4">📝</div>
              <p>Belum ada tugas. Yuk tambah yang pertama!</p>
            </motion.div>
          )}
        </div>

        {/* Pagination */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-8 flex items-center justify-center gap-4"
        >
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => todoStore.setPage(todoStore.page - 1)}
            disabled={todoStore.page <= 1}
            className="p-2 rounded-xl bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </motion.button>

          <div className="flex items-center gap-1">
            <span className="text-sm text-slate-500">Halaman</span>
            <span className="bg-blue-50 text-blue-600 font-bold px-3 py-1 rounded-lg text-sm">
              {todoStore.page}
            </span>
          </div>

          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => todoStore.setPage(todoStore.page + 1)}
            className="p-2 rounded-xl bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 transition-colors"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </motion.button>
        </motion.div>
      </motion.div>
    </div>
  );
});

export default TodoPage;
