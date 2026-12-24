import "./addEditModalPage.css";
import ButtonLarge from "../Buttons/ButtonLarge";
import AddColumnArea from "./AddColumnArea";
import { useState } from "react";
import Modal from "react-bootstrap/Modal";
import trapTabKey from "../../utils/trapTabKey.js";
import validateColumnNames from "../../utils/validateColumnNames.js";
import validateRequired from "../../utils/validateRequired.js";

function EditBoardModalPage(props) {
  const [error, setError] = useState("");
  const [boardNameError, setBoardNameError] = useState("");
  const [needsConfirm, setNeedsConfirm] = useState(false);
  const [selectedColumns, setSelectedColumns] = useState(
    props.activeBoard.columns,
  );
  const [addBoardColumnAreas, setAddBoardColumnAreas] = useState([
    { id: 1, value: "" },
  ]);

  const columnsToDelete = props.activeBoard.columns.filter(
    (column) =>
      column.tasks.length > 0 &&
      selectedColumns.every((col) => col.id !== column.id),
  );

  const deleteColumnAreaOnClick = (index) => {
    setAddBoardColumnAreas((prev) => prev.filter((_, i) => i !== index));
    setError("");
  };

  const addColunmAreaBtn = () => {
    setAddBoardColumnAreas((prev) => [
      ...prev,
      { id: crypto.randomUUID(), value: "" },
    ]);
    setError("");
  };

  const handleColumnChange = (id, newValue) => {
    setAddBoardColumnAreas((prev) =>
      prev.map((area) =>
        area.id === id ? { ...area, value: newValue } : area,
      ),
    );
    setError("");
  };

  const handleSelectedColumnChange = (id, newValue) => {
    setSelectedColumns((prev) =>
      prev.map((column) =>
        column.id === id ? { ...column, name: newValue } : column,
      ),
    );
    setError("");
  };

  const deleteSelectedColumnOnClick = (index) => {
    setSelectedColumns((prev) => prev.filter((_, i) => i !== index));
    setError("");
    setNeedsConfirm(false);
  };

  const editSelectedBoard = (e) => {
    e.preventDefault();

    const boardName = document.getElementById("boardNameInput").value.trim();
    const errorBoardName = validateRequired(boardName);
    if (errorBoardName !== null) {
      setBoardNameError(errorBoardName);
      return;
    }
    const newColumnNames = addBoardColumnAreas
      .map((area) => area.value.trim())
      .filter(Boolean);

    const allColumnNames = [
      ...selectedColumns.map((column) => column.name),
      ...newColumnNames,
    ];

    const validationError = validateColumnNames(allColumnNames);
    if (validationError !== null) {
      setError(validationError);
      return;
    }

    if (columnsToDelete.length > 0 && !needsConfirm) {
      setNeedsConfirm(true);
      return;
    }

    const editedBoard = {
      name: boardName,
      columns: [
        ...selectedColumns.map((column) => ({
          ...column,
          name: column.name.trim(),
        })),
        ...newColumnNames.map((a) => ({
          id: crypto.randomUUID(),
          name: a,
          tasks: [],
        })),
      ],
    };

    props.editBoard(editedBoard.name, editedBoard.columns);
    props.closeModal();
  };

  return (
    <Modal
      show
      onHide={props.closeModal}
      onKeyDown={trapTabKey}
      centered
      animation={false}
      contentClassName="taskModal-content rounded-6"
      aria-labelledby="editBoardTitle"
    >
      <div className="modal-header">
        {" "}
        <h1 className="modal-title" id="editBoardTitle">
          Edit Board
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
        <form onSubmit={editSelectedBoard}>
          <div>
            <label htmlFor="boardNameInput" className="modalTitle">
              Board Name
            </label>
            <br />
            <input
              type="text"
              id="boardNameInput"
              name="boardNameInput"
              className="modalInput modalInputTitle"
              placeholder="e.g. Marketing Plan"
              defaultValue={props.activeBoard.name}
              required
              autoFocus
              onChange={() => setBoardNameError("")}
            />
            {boardNameError && <p className="text-danger">{boardNameError}</p>}
          </div>
          <div>
            <label htmlFor="boardColumns" className="modalTitle">
              Board Columns
            </label>
            {selectedColumns.map((column, index) => (
              <AddColumnArea
                key={column.id}
                id={column.id}
                value={column.name}
                onChange={handleSelectedColumnChange}
                onClick={() => deleteSelectedColumnOnClick(index)}
              />
            ))}
          </div>
          <div>
            {addBoardColumnAreas.map((area, index) => (
              <AddColumnArea
                key={area.id}
                id={area.id}
                value={area.value}
                onClick={() => deleteColumnAreaOnClick(index)}
                onChange={handleColumnChange}
              />
            ))}
          </div>
          {error && <p className="text-danger">{error}</p>}
          {needsConfirm && columnsToDelete.length > 0 && (
            <p className="text-danger">
              Deleting the column results in the deletion of tasks
            </p>
          )}
          <div className="editBoardModal-btn-1">
            <ButtonLarge
              option="subButton"
              text="+ Add New Column"
              onClick={addColunmAreaBtn}
              type="button"
            />
          </div>
          <div className="editBoardModal-btn-2">
            <ButtonLarge
              option="activeButton"
              text={needsConfirm ? "Confirm and delete" : "Edit Board"}
              type="submit"
            />
          </div>
        </form>
      </div>
    </Modal>
  );
}

export default EditBoardModalPage;
