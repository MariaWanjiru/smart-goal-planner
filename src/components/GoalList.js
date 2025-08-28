import React, { useState } from "react";

function GoalList({ goals, updateGoal, deleteGoal }) {
  const [depositAmount, setDepositAmount] = useState({});

  const handleDepositChange = (id, value) => {
    setDepositAmount((prev) => ({ ...prev, [id]: value }));
  };

  const handleDeposit = (goal) => {
    const amount = parseFloat(depositAmount[goal.id]);
    if (!amount || amount <= 0) {
      alert("Enter a valid amount");
      return;
    }
    // Corrected updateGoal call
    updateGoal(goal.id, { savedAmount: goal.savedAmount + amount });
    setDepositAmount((prev) => ({ ...prev, [goal.id]: "" }));
  };

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString();
  };

  return (
    <div className="goal-list">
      <h2>Your Goals</h2>
      {goals.length === 0 ? (
        <p>No goals yet!</p>
      ) : (
        <ul>
          {goals.map((goal) => {
            const progress = Math.min(
              (goal.savedAmount / goal.targetAmount) * 100,
              100
            );
            const remaining = goal.targetAmount - goal.savedAmount;
            const deadlineDate = new Date(goal.deadline);
            const today = new Date();
            const daysLeft = Math.ceil(
              (deadlineDate - today) / (1000 * 60 * 60 * 24)
            );
            let status = "";
            if (goal.savedAmount >= goal.targetAmount) status = "Completed";
            else if (daysLeft < 0) status = "Overdue";
            else if (daysLeft <= 30) status = "Deadline Soon";

            return (
              <li key={goal.id} className={`goal-item ${status.toLowerCase()}`}>
                <h3>{goal.name}</h3>
                <p>Category: {goal.category}</p>
                <p>
                  Saved: ${goal.savedAmount} / ${goal.targetAmount} (
                  {progress.toFixed(1)}%)
                </p>
                <div className="progress-bar">
                  <div
                    className="progress"
                    style={{ width: `${progress}%` }}
                  ></div>
                </div>
                <p>Remaining: ${remaining}</p>
                <p>
                  Deadline: {formatDate(goal.deadline)} {status && `- ${status}`}
                </p>
                <div className="deposit">
                  <input
                    type="number"
                    placeholder="Deposit Amount"
                    value={depositAmount[goal.id] || ""}
                    onChange={(e) =>
                      handleDepositChange(goal.id, e.target.value)
                    }
                  />
                  <button onClick={() => handleDeposit(goal)}>Deposit</button>
                </div>
                <button className="delete" onClick={() => deleteGoal(goal.id)}>
                  Delete
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

export default GoalList;