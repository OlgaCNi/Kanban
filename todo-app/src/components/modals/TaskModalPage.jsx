import "./addEditModalPage.css";
import Modal from "react-bootstrap/Modal";
import trapTabKey from "../../utils/trapTabKey.js";

function TaskModalPage(props) {
  return (
    <Modal
      onKeyDown={trapTabKey}
      show
      onHide={props.closeModal}
      onEscapeKeyDown={props.closeModal}
      centered
      animation={false}
      contentClassName="taskModal-content rounded-6"
      aria-labelledby="taskTitle"
    >
      <div className="modal-header">
        <h1 className="modal-title " id="taskTitle">
          {props.selectedTask.title}
        </h1>
        <div className="dropdown">
          <button
            className="dotsTaskButton"
            type="button"
            data-bs-toggle="dropdown"
            aria-expanded="false"
            aria-label="Task actions"
          >
            &#x22EE;
          </button>
          <ul className="dropdown-menu">
            <li>
              <button
                type="button"
                className="dropdown-item"
                onClick={() =>
                  props.openEditModalPage(
                    props.selectedTask.id,
                    props.selectedTask.title,
                    props.selectedTask.description,
                    props.selectedTask.status,
                    props.selectedTask.date,
                    props.selectedTask.subtasks,
                  )
                }
              >
                Edit Task
              </button>
            </li>
            <li>
              <button
                type="button"
                className="dropdown-item"
                onClick={() => {
                  props.setisTaskOPen(false);
                  props.setIsDeleteTaskOpen(true);
                }}
              >
                Delete
              </button>
            </li>
          </ul>
        </div>
      </div>
      <div className="modal-body">
        <p className="taskModal-text">{props.selectedTask.description}</p>
        <h2 className="modalTitle">Subtasks</h2>
        <div>
          <ul className="taskModal-subtasksList">
            {props.selectedTask.subtasks.map((subtask) => (
              <li
                className={
                  subtask.isCompleted
                    ? "modalTitle subtasksListItems subtasksIsCompleted"
                    : "modalTitle subtasksListItems"
                }
                key={subtask.id}
                id={subtask.id}
              >
                <input
                  type="checkbox"
                  className="checkboxInput"
                  onChange={() => {
                    props.toggleSubtask(
                      props.selectedTask.id,
                      props.selectedTask.status,
                      subtask.id,
                    );
                  }}
                  checked={subtask.isCompleted}
                />
                {subtask.title}
              </li>
            ))}
          </ul>
        </div>
        <div className="modalStatusInput-container">
          <label className="modalTitle" htmlFor="statusInput">
            Current Status
          </label>
          <br />
          <select
            className="modalInput"
            name="statusInput"
            id="statusInput"
            value={props.selectedTask.status}
            onChange={(e) =>
              props.changeTaskColumn(
                props.selectedTask.id,
                props.selectedTask.status,
                e.target.value,
              )
            }
          >
            {props.columns.map((column) => (
              <option key={column.name} value={column.name}>
                {column.name}
              </option>
            ))}
          </select>
        </div>
        <span className="modalTitle">Created: </span>
        <span className="taskModal-text"> {props.selectedTask.date}</span>
      </div>
    </Modal>
  );
}

export default TaskModalPage;
