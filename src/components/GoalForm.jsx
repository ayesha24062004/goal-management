import { useState } from "react";

function GoalForm({ onAddGoal }) {
  const [goalText, setGoalText] = useState("");
  const [importance, setImportance] = useState("Medium"); // default

  const handleSubmit = (e) => {
    e.preventDefault();
    onAddGoal(goalText, importance);
    setGoalText("");
    setImportance("Medium");
  };

  return (
    <form onSubmit={handleSubmit} className="goal-form">
      <input
        type="text"
        value={goalText}
        onChange={(e) => setGoalText(e.target.value)}
        placeholder="Enter a goal..."
        required
      />
      <select
        value={importance}
        onChange={(e) => setImportance(e.target.value)}
      >
        <option value="Low">Low</option>
        <option value="Medium">Medium</option>
        <option value="High">High</option>
      </select>
      <button type="submit">Add Goal</button>
    </form>
  );
}

export default GoalForm;
