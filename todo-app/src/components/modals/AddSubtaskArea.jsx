import DeleteSubtaskBtn from "../../assets/icon-cross.svg?react";
import "./addEditModalPage.css";

function AddSubtaskArea(props) {
  return (
    <div className="subtaskArea">
      <textarea
        className="modalInput modalInputSubtask"
        placeholder="e.g. Make coffee"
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

export default AddSubtaskArea;
