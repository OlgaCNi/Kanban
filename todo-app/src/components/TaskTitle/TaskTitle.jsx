import "./taskTitle.css";

function TaskTitle({ taskTitle, numOfSubtasks, date }) {
  return (
    <div>
      <h1 className="taskTitle">{taskTitle}</h1>
      <p className="subtasksTitle">{numOfSubtasks} subtasks</p>
      <p className="dateTitle">{date}</p>
    </div>
  );
}

export default TaskTitle;
