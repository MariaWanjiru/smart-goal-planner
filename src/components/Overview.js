import React from "react";

function Overview({ goals }) {
  const totalGoals = goals.length;
  const totalSaved = goals.reduce((sum, goal) => sum + goal.savedAmount, 0);
  const completedGoals = goals.filter(
    (goal) => goal.savedAmount >= goal.targetAmount
  ).length;

  const formatDate = (dateStr) => new Date(dateStr).toLocaleDateString();

  const getStatus = (goal) => {
    const today = new Date();
    const deadlineDate = new Date(goal.deadline);
    const daysLeft = Math.ceil((deadlineDate - today) / (1000 * 60 * 60 * 24));

    if (goal.savedAmount >= goal.targetAmount) return "Completed";
    if (daysLeft < 0) return "Overdue";
    if (daysLeft <= 30) return "Deadline Soon";
    return "";
  };

  return (
    <div className="overview">
      <h2>Overview</h2>
      <p>Total Goals: {totalGoals}</p>
      <p>Total Saved: ${totalSaved}</p>
      <p>Completed Goals: {completedGoals}</p>
      <ul>
        {goals.map((goal) => (
          <li key={goal.id}>
            {goal.name} - {getStatus(goal)} - Deadline: {formatDate(goal.deadline)}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Overview;