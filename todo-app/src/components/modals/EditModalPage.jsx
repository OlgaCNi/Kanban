import "./addEditModalPage.css";
import ButtonLarge from "../Buttons/ButtonLarge";
import AddSubtaskArea from "./AddSubtaskArea";
import { useState } from "react";
import Modal from "react-bootstrap/Modal";
import trapTabKey from "../../utils/trapTabKey.js";
import validateRequired from "../../utils/validateRequired.js";

function EditModalPage(props) {
  const [error, setError] = useState("");
  const [addSubtaskAreas, setAddSubtaskAreas] = useState([
    { id: 1, value: "" },
  ]);
  const [selectedSubtasks, setSelectedSubtasks] = useState(
    props.selectedTask.subtasks,
  );
  const addSubtaskAreaBtn = () => {
    setAddSubtaskAreas((prev) => [
      ...prev,
      { id: crypto.randomUUID(), value: "" },
    ]);
  };
  const deleteOnClick = (index) => {
    setAddSubtaskAreas((prev) => prev.filter((_, i) => i !== index));
  };
  const deleteSelectedOnClick = (index) => {
    setSelectedSubtasks((prev) => prev.filter((_, i) => i !== index));
  };

  const editSelectedTask = (e) => {
    e.preventDefault();

    const title = document.getElementById("titleInput").value.trim();
    const titleError = validateRequired(title);
    if (titleError !== null) {
      setError(titleError);
      return;
    }

    const editedTask = {
      title: title,
      description: document.getElementById("descriptionInput").value,
      status: statusOptionValue,
      subtasks: [
        ...selectedSubtasks
          .map((subtask) => ({ ...subtask, title: subtask.title.trim() }))
          .filter((subtask) => subtask.title !== ""),
        ...addSubtaskAreas
          .map((subtaskArea) => subtaskArea.value.trim())
          .filter(Boolean)
          .map((subtask) => ({
            title: subtask,
            isCompleted: false,
            id: crypto.randomUUID(),
          })),
      ],
    };
    props.editTask(
      props.selectedTask.id,
      editedTask,
      statusOptionValue,
      props.selectedTask.status,
    );
    props.closeModal();
  };

  const handleAddSubtaskChange = (id, newValue) => {
    setAddSubtaskAreas((prev) =>
      prev.map((area) =>
        area.id === id ? { ...area, value: newValue } : area,
      ),
    );
  };

  const handleSubtaskChange = (id, newValue) => {
    setSelectedSubtasks((prev) => {
      return prev.map((subtask) => {
        return id === subtask.id ? { ...subtask, title: newValue } : subtask;
      });
    });
  };

  const [statusOptionValue, setStatusOptionValue] = useState(
    props.selectedTask.status,
  );
  const selectOptOnChanhge = (e) => {
    setStatusOptionValue(e.target.value);
  };

  return (
    <Modal
      show
      onHide={props.closeModal}
      onKeyDown={trapTabKey}
      centered
      animation={false}
      contentClassName="taskModal-content rounded-6"
      aria-labelledby="editTaskTitle"
    >
      <div className="modal-header">
        {" "}
        <h1 className="modal-title " id="editTaskTitle">
          Edit Task
        </h1>{" "}
        <button
          type="button"
          className="btn-close"
          data-bs-dismiss="modal"
          aria-label="Close"
          onClick={props.closeModal}
        ></button>{" "}
      </div>{" "}
      <div className="modal-body">
        <form onSubmit={editSelectedTask}>
          <div className="modalTitleInput-container">
            <label className="modalTitle" htmlFor="titleInput">
              Title
            </label>
            <br />
            <textarea
              name="titleInput"
              id="titleInput"
              className="modalInput modalInputTitle"
              placeholder="e.g. Take coffee break"
              defaultValue={props.selectedTask.title}
              required
              autoFocus
              onChange={() => setError("")}
            />
            {error && <p className="text-danger">{error}</p>}
          </div>
          <div className="modalDescriptionInput-container">
            <label className="modalTitle" htmlFor="descriptionInput">
              Description
            </label>
            <br />
            <textarea
              name="descriptionInput"
              id="descriptionInput"
              className="modalInput modalInputDescription"
              defaultValue={props.selectedTask.description}
              placeholder="e.g. It`s always good to take a break. This 15 minute break will recharge the batteries a little."
            />
          </div>
          <div className="modalSubtaskInput-container">
            <label className="modalTitle" htmlFor="subtaskInput">
              Subtasks
            </label>
            <br />
            <div>
              {selectedSubtasks.map((subtask, index) => (
                <AddSubtaskArea
                  key={subtask.id}
                  id={subtask.id}
                  onClick={() => deleteSelectedOnClick(index)}
                  value={subtask.title}
                  onChange={handleSubtaskChange}
                />
              ))}
            </div>
            <div>
              {addSubtaskAreas.map((area, index) => (
                <AddSubtaskArea
                  key={area.id}
                  id={area.id}
                  onClick={() => deleteOnClick(index)}
                  value={area.value}
                  onChange={handleAddSubtaskChange}
                />
              ))}
            </div>
          </div>
          <ButtonLarge
            option="subButton"
            text="+ Add New Subtask"
            onClick={addSubtaskAreaBtn}
            type="button"
          />
          <div className="modalStatusInput-container">
            <label className="modalTitle" htmlFor="statusInput">
              Status
            </label>
            <br />
            <select
              className="modalInput"
              name="statusInput"
              id="statusInput"
              onChange={selectOptOnChanhge}
              value={statusOptionValue}
            >
              {props.columns.map((column) => (
                <option key={column.name} value={column.name}>
                  {column.name}
                </option>
              ))}
            </select>
          </div>
          <ButtonLarge option="activeButton" text="Edit Task" type="submit" />
        </form>
      </div>
    </Modal>
  );
}

export default EditModalPage;
