import TaskTitle from "../TaskTitle/TaskTitle";
import "./BoardTask.css";

function BoardTask(props) {
  const open = () => {
    props.openTaskModalPage(
      props.task.id,
      props.task.title,
      props.task.description,
      props.task.status,
      props.task.date,
      props.task.subtasks,
    );
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      open();
    }
  };
  return (
    <div
      className="boardTask-container"
      onClick={open}
      onKeyDown={handleKeyDown}
      role="button"
      tabIndex={0}
      ref={props.provided.innerRef}
      {...props.provided.draggableProps}
      {...props.provided.dragHandleProps}
    >
      <TaskTitle
        taskTitle={props.task.title}
        numOfSubtasks={props.task.subtasks.length}
        date={props.task.date}
      />
    </div>
  );
}

export default BoardTask;
