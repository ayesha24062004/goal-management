function GoalList({ goals, onDeleteGoal, onToggleComplete }) {
  return (
    <ul className="goal-list">
      {goals.map((goal) => (
        <li
          key={goal.id}
          className={`goal-item ${
            goal.importance.toLowerCase()
          }-importance`}
        >
          <div className="goal-left">
            <input
              type="checkbox"
              checked={goal.completed}
              onChange={() => onToggleComplete(goal.id)}
            />
            <span className={`goal-text ${goal.completed ? "completed" : ""}`}>
              {goal.text}
            </span>
          </div>

          <p><strong>Importance:</strong> {goal.importance}</p>
          <p><strong>Added at:</strong> {goal.timestamp}</p>
          <p><strong>Status:</strong> {goal.completed ? "Completed" : "Pending"}</p>

          <button className="delete-btn" onClick={() => onDeleteGoal(goal.id)}>
            ❌ Delete
          </button>
        </li>
      ))}
    </ul>
  );
}

export default GoalList;
