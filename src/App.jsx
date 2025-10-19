import { useState, useEffect } from "react";
import GoalForm from "./components/GoalForm";
import GoalList from "./components/GoalList";
import Dashboard from "./components/Dashboard";
import "./App.css";

function App() {
  const [goals, setGoals] = useState([]);
  const [darkMode, setDarkMode] = useState(false);

  // Load goals from localStorage
  useEffect(() => {
    const storedGoals = localStorage.getItem("goals");
    if (storedGoals) setGoals(JSON.parse(storedGoals));
  }, []);

  // Save goals to localStorage whenever goals change
  useEffect(() => {
    localStorage.setItem("goals", JSON.stringify(goals));
  }, [goals]);

  // Add a new goal
  const addGoal = (text, importance) => {
    if (!text.trim()) return;
    const goal = {
      id: Date.now(),
      text,
      completed: false,
      importance,
      timestamp: new Date().toLocaleString(),
    };
    setGoals((prev) => [...prev, goal]);
  };

  // Delete a goal
  const deleteGoal = (id) => {
    setGoals((prev) => prev.filter((goal) => goal.id !== id));
  };

  // Toggle complete
  const toggleComplete = (id) => {
    setGoals((prev) =>
      prev.map((goal) =>
        goal.id === id ? { ...goal, completed: !goal.completed } : goal
      )
    );
  };

  return (
    <div className={darkMode ? "app-container dark-mode" : "app-container light-mode"}>
      <button
        className="dark-mode-toggle"
        onClick={() => setDarkMode(!darkMode)}
      >
        {darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
      </button>

      <h1>Goal Management App</h1>
      <GoalForm onAddGoal={addGoal} darkMode={darkMode} />
      <Dashboard goals={goals} darkMode={darkMode} />
      <GoalList
        goals={goals}
        onDeleteGoal={deleteGoal}
        onToggleComplete={toggleComplete}
        darkMode={darkMode}
      />
    </div>
  );
}

export default App;
