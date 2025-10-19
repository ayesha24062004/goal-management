function Dashboard({ goals }) {
  const totalByImportance = {
    Low: goals.filter((g) => g.importance === "Low").length,
    Medium: goals.filter((g) => g.importance === "Medium").length,
    High: goals.filter((g) => g.importance === "High").length,
  };

  const completedByImportance = {
    Low: goals.filter((g) => g.importance === "Low" && g.completed).length,
    Medium: goals.filter((g) => g.importance === "Medium" && g.completed).length,
    High: goals.filter((g) => g.importance === "High" && g.completed).length,
  };

  const getPercent = (importance) =>
    totalByImportance[importance]
      ? Math.round((completedByImportance[importance] / totalByImportance[importance]) * 100)
      : 0;

  return (
    <div className="dashboard">
      <h2>Dashboard</h2>
      {["Low", "Medium", "High"].map((level) => (
        <div key={level} className="dashboard-section">
          <p>
            <strong>{level} Importance:</strong> {completedByImportance[level]}/{totalByImportance[level]} Completed
          </p>
          <div className="progress-bar">
            <div className={`progress-fill ${level.toLowerCase()}`} style={{ width: `${getPercent(level)}%` }}></div>
          </div>
          <p>{getPercent(level)}%</p>
        </div>
      ))}
    </div>
  );
}

export default Dashboard;
