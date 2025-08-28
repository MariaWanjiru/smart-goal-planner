import React, { useState } from "react";

function GoalItem({ goal, updateGoal, deleteGoal }) {
  const [depositAmount, setDepositAmount] = useState("");

  const handleDeposit = () => {
    const amount = parseFloat(depositAmount);
    if (!amount || amount <= 0) {
      alert("Enter a valid amount");
      return;
    }
    updateGoal(goal.id, { savedAmount: goal.savedAmount + amount });
    setDepositAmount("");
  };

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString();
  };

  const progress = Math.min((goal.savedAmount / goal.targetAmount) * 100, 100);
  const remaining = goal.targetAmount - goal.savedAmount;
  const deadlineDate = new Date(goal.deadline);
  const today = new Date();
  const daysLeft = Math.ceil((deadlineDate - today) / (1000 * 60 * 60 * 24));

  let status = "";
  if (goal.savedAmount >= goal.targetAmount) status = "Completed";
  else if (daysLeft < 0) status = "Overdue";
  else if (daysLeft <= 30) status = "Deadline Soon";

  return (
    <li className={`goal-item ${status.toLowerCase()}`}>
      <h3>{goal.name}</h3>
      <p>Category: {goal.category}</p>
      <p>
        Saved: ${goal.savedAmount} / ${goal.targetAmount} ({progress.toFixed(1)}%)
      </p>
      <div className="progress-bar">
        <div className="progress" style={{ width: `${progress}%` }}></div>
      </div>
      <p>Remaining: ${remaining}</p>
      <p>Deadline: {formatDate(goal.deadline)} {status && `- ${status}`}</p>
      <div className="deposit">
        <input
          type="number"
          placeholder="Deposit Amount"
          value={depositAmount}
          onChange={(e) => setDepositAmount(e.target.value)}
        />
        <button onClick={handleDeposit}>Deposit</button>
      </div>
      <button className="delete" onClick={() => deleteGoal(goal.id)}>Delete</button>
    </li>
  );
}

export default GoalItem;
Then, update GoalList.js to use this component:

javascript
Copy code
import React from "react";
import GoalItem from "./GoalItem";

function GoalList({ goals, updateGoal, deleteGoal }) {
  return (
    <div className="goal-list">
      <h2>Your Goals</h2>
      {goals.length === 0 ? (
        <p>No goals yet!</p>
      ) : (
        <ul>
          {goals.map((goal) => (
            <GoalItem
              key={goal.id}
              goal={goal}
              updateGoal={updateGoal}
              deleteGoal={deleteGoal}
            />
          ))}
        </ul>
      )}
    </div>
  );
}

export default GoalList;