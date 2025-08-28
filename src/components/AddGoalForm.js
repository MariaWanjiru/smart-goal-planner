import React, { useState } from "react";

function AddGoalForm({ addGoal }) {
  const [name, setName] = useState("");
  const [targetAmount, setTargetAmount] = useState("");
  const [category, setCategory] = useState("");
  const [deadline, setDeadline] = useState("");
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!name.trim()) newErrors.name = "Goal name is required.";
    if (!targetAmount || targetAmount <= 0)
      newErrors.targetAmount = "Target amount must be greater than 0.";
    if (!category.trim()) newErrors.category = "Category is required.";
    if (!deadline) newErrors.deadline = "Deadline is required.";
    else if (new Date(deadline) < new Date())
      newErrors.deadline = "Deadline cannot be in the past.";
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const newGoal = {
      name: name.trim(),
      targetAmount: parseFloat(targetAmount),
      savedAmount: 0,
      category: category.trim(),
      deadline,
      createdAt: new Date().toISOString().split("T")[0],
    };

    addGoal(newGoal);

    // Reset form
    setName("");
    setTargetAmount("");
    setCategory("");
    setDeadline("");
    setErrors({});
  };

  return (
    <form onSubmit={handleSubmit} className="add-goal-form">
      <h2>Add New Goal</h2>

      <input
        type="text"
        placeholder="Goal Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      {errors.name && <p className="error">{errors.name}</p>}

      <input
        type="number"
        placeholder="Target Amount"
        value={targetAmount}
        onChange={(e) => setTargetAmount(e.target.value)}
      />
      {errors.targetAmount && <p className="error">{errors.targetAmount}</p>}

      <input
        type="text"
        placeholder="Category"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      />
      {errors.category && <p className="error">{errors.category}</p>}

      <input
        type="date"
        value={deadline}
        onChange={(e) => setDeadline(e.target.value)}
      />
      {errors.deadline && <p className="error">{errors.deadline}</p>}

      <button type="submit">Add Goal</button>
    </form>
  );
}

export default AddGoalForm;