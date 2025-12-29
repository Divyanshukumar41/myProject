import React from "react";

const Inndex = () => {
  const tasks = [
    { id: 1, title: "Learn React", completed: true },
    { id: 2, title: "Learn JavaScript", completed: false },
    { id: 3, title: "Learn CSS", completed: true },
  ];

  const completedTasks = tasks.filter((task) => task.completed);

  return (
    <ul>
      {completedTasks.map((task) => (
        <li key={task.id}>{task.title}</li>
      ))}
    </ul>
  );
}
export default Inndex;
