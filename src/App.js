import React, { useEffect, useState } from "react";
import "./App.css";
import GoalList from "./components/GoalList";
import AddGoalForm from "./components/AddGoalForm";
import Overview from "./components/Overview";

function App() {
  const [goals, setGoals] = useState([]);

  // Fetch goals from JSON server
  useEffect(() => {
    fetch("http://localhost:3001/goals")
      .then((res) => res.json())
      .then((data) => setGoals(data))
      .catch((err) => console.error("Error fetching goals:", err));
  }, []);

  // Add a new goal
  const addGoal = (goal) => {
    fetch("http://localhost:3001/goals", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(goal),
    })
      .then((res) => res.json())
      .then((newGoal) => setGoals([...goals, newGoal]));
  };

  // Update a goal (e.g., deposit)
  const updateGoal = (id, updatedFields) => {
    fetch(`http://localhost:3001/goals/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedFields),
    })
      .then((res) => res.json())
      .then((updatedGoal) =>
        setGoals(goals.map((goal) => (goal.id === id ? updatedGoal : goal)))
      );
  };

  // Delete a goal
  const deleteGoal = (id) => {
    fetch(`http://localhost:3001/goals/${id}`, { method: "DELETE" }).then(
      () => setGoals(goals.filter((goal) => goal.id !== id))
    );
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Smart Goal Planner</h1>
      </header>

      <Overview goals={goals} />
      <AddGoalForm addGoal={addGoal} />
      <GoalList goals={goals} updateGoal={updateGoal} deleteGoal={deleteGoal} />
    </div>
  );
}

export default App;