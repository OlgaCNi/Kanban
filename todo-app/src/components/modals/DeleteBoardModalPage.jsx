import "./deleteModalPage.css";
import ButtonMedium from "../Buttons/ButtonMedium.jsx";
import Modal from "react-bootstrap/Modal";
import trapTabKey from "../../utils/trapTabKey.js";

function DeleteBoardModalPage(props) {
  return (
    <Modal
      show
      onHide={props.closeModal}
      onKeyDown={trapTabKey}
      centered
      animation={false}
      contentClassName="deleteModal-content rounded-6"
      aria-labelledby="deleteBoardTitle"
    >
      <div className="modal-header">
        {" "}
        <h1 className="modal-title deleteModal-title" id="deleteBoardTitle">
          Delete this board?
        </h1>{" "}
      </div>{" "}
      <div className="modal-body">
        <p className="deleteModal-text">
          Are you sure you want to delete the "{props.activeBoardName}" board?
          This action cannot be reversed.
        </p>
        <ButtonMedium
          autoFocus
          text="Delete"
          option="deleteButton"
          onClick={props.deleteBoard}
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

export default DeleteBoardModalPage;
