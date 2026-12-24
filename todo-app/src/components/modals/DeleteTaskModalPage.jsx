import "./deleteModalPage.css";
import ButtonMedium from "../Buttons/ButtonMedium.jsx";
import Modal from "react-bootstrap/Modal";
import trapTabKey from "../../utils/trapTabKey.js";

function DeleteTaskModalPage(props) {
  return (
    <Modal
      show
      onHide={props.closeModal}
      onKeyDown={trapTabKey}
      centered
      animation={false}
      contentClassName="deleteModal-content rounded-6"
      aria-labelledby="deleteTAskTitle"
    >
      <div className="modal-header">
        {" "}
        <h1 className="modal-title  deleteModal-title" id="deleteTAskTitle">
          Delete this task?
        </h1>{" "}
      </div>{" "}
      <div className="modal-body">
        <p className="deleteModal-text">
          Are you sure you want to delete the "{props.selectedTask.title}" task
          and its subtasks? This action cannot be reversed.
        </p>
        <ButtonMedium
          autoFocus
          text="Delete"
          option="deleteButton"
          onClick={() =>
            props.deleteTask(props.selectedTask.id, props.selectedTask.status)
          }
        />
        <ButtonMedium
          text="Cancel"
          option="cancelButton"
          onClick={props.closeModal}
        />
      </div>
    </Modal>
  );
}

export default DeleteTaskModalPage;
