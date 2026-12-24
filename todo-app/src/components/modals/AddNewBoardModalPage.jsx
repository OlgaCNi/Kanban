import "./addEditModalPage.css";
import ButtonLarge from "../Buttons/ButtonLarge";
import AddColumnArea from "./AddColumnArea";
import { useState } from "react";
import Modal from "react-bootstrap/Modal";
import trapTabKey from "../../utils/trapTabKey.js";
import validateColumnNames from "../../utils/validateColumnNames.js";
import validateRequired from "../../utils/validateRequired.js";

function AddNewBoardModalPage(props) {
  const [error, setError] = useState("");
  const [boardNameError, setBoardNameError] = useState("");
  const [addBoardColumnAreas, setAddBoardColumnAreas] = useState([
    { id: 1, value: "" },
  ]);

  const handleColumnChange = (id, newValue) => {
    setAddBoardColumnAreas((prev) =>
      prev.map((area) =>
        area.id === id ? { ...area, value: newValue } : area,
      ),
    );
    setError("");
  };

  const addColunmAreaBtn = () => {
    setAddBoardColumnAreas((prev) => [
      ...prev,
      { id: crypto.randomUUID(), value: "" },
    ]);
  };

  const deleteColumnAreaOnClick = (index) => {
    setAddBoardColumnAreas((prev) => prev.filter((_, i) => i !== index));
    setError("");
  };

  const addNewBoard = (e) => {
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

    const validationError = validateColumnNames(newColumnNames);
    if (validationError !== null) {
      setError(validationError);
      return;
    }

    const newBoard = {
      name: boardName,
      id: crypto.randomUUID(),
      columns: [
        ...newColumnNames.map((a) => ({
          id: crypto.randomUUID(),
          name: a,
          tasks: [],
        })),
      ],
    };
    props.addBoard(newBoard);
    props.closeModal();
  };

  return (
    <Modal
      show
      onHide={props.closeModal}
      onKeyDown={trapTabKey}
      centered
      animation={false}
      contentClassName="columnModal-content rounded-6"
      aria-labelledby="addNewBoardTitle"
    >
      <div className="modal-header">
        {" "}
        <h1 className="modal-title " id="addNewBoardTitle">
          Add New Board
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
        <form onSubmit={addNewBoard}>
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
              text="Add New Board"
              type="submit"
            />
          </div>
        </form>
      </div>
    </Modal>
  );
}

export default AddNewBoardModalPage;
