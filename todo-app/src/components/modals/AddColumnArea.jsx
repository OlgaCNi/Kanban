import DeleteSubtaskBtn from "../../assets/icon-cross.svg?react";
import "./addEditModalPage.css";

function AddColumnArea(props) {
  return (
    <div className="subtaskArea">
      <textarea
        className="modalInput modalInputSubtask"
        placeholder="e.g. To Do"
        value={props.value}
        onChange={(e) => {
          props.onChange(props.id, e.target.value);
        }}
      />
      <button
        className="deleteSubtaskBtn"
        type="button"
        onClick={() => {
          props.onClick(props.id);
        }}
        aria-label="Delete Subtask"
      >
        <DeleteSubtaskBtn />
      </button>
    </div>
  );
}

export default AddColumnArea;
