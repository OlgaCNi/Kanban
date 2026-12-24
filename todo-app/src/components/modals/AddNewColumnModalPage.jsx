import { useState } from "react";
import ButtonLarge from "../Buttons/ButtonLarge";
import "./addEditModalPage.css";
import Modal from "react-bootstrap/Modal";
import trapTabKey from "../../utils/trapTabKey.js";
import validateColumnNames from "../../utils/validateColumnNames.js";

function AddNewColumnModalPage(props) {
  const [columnName, setColumnName] = useState("");
  const [error, setError] = useState("");

  const addColumn = (e) => {
    e.preventDefault();

    const newColumn = {
      name: columnName.trim(),
      id: crypto.randomUUID(),
      tasks: [],
    };

    const allColumns = [
      ...props.columns.map((column) => column.name),
      newColumn.name,
    ];

    const validatedColumnNames = validateColumnNames(allColumns);
    if (validatedColumnNames !== null) {
      setError(validatedColumnNames);
      return;
    }
    props.addColumn(newColumn);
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
      aria-labelledby="addNewColumnTitle"
    >
      <div className="modal-header">
        {" "}
        <h1 className="modal-title " id="addNewColumnTitle">
          + Add New Column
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
        <form onSubmit={addColumn}>
          <div id="modalTitle-container">
            <label htmlFor="columnNameInput" className="modalTitle">
              Column Name
            </label>
            <input
              type="text"
              name="columnNameInput"
              id="columnNameInput"
              className="modalInput modalInputTitle"
              placeholder="e.g. For review"
              value={columnName}
              onChange={(e) => {
                (setColumnName(e.target.value), setError(""));
              }}
              required
              autoFocus
            />
            {error && <p className="text-danger">{error}</p>}
          </div>
          <ButtonLarge text="Add Column" option="activeButton" type="submit" />
        </form>
      </div>
    </Modal>
  );
}

export default AddNewColumnModalPage;
