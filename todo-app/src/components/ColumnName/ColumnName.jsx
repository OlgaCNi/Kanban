import "./columnName.css";

function ColumnName(props) {
  return (
    <div className="boardName-container">
      <input
        type="color"
        name="color"
        id="colorInput"
        value={props.colorByColumn[props.objectKey]}
        onChange={(e) =>
          props.setColumnColor(
            props.activeBoardId,
            props.columnId,
            e.target.value,
          )
        }
      />
      <h1 className="boardNameTitle">
        {props.columnName.toUpperCase()} ({props.numOfTasks})
      </h1>
      <button
        id="sortBtn"
        type="button"
        onClick={() => props.setDateOrder((prev) => !prev)}
        aria-label="Sort by date"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          fill="gray"
          className="bi bi-arrow-down-up"
          viewBox="0 0 16 16"
        >
          <path
            fillRule="evenodd"
            d="M11.5 15a.5.5 0 0 0 .5-.5V2.707l3.146 3.147a.5.5 0 0 0 .708-.708l-4-4a.5.5 0 0 0-.708 0l-4 4a.5.5 0 1 0 .708.708L11 2.707V14.5a.5.5 0 0 0 .5.5m-7-14a.5.5 0 0 1 .5.5v11.793l3.146-3.147a.5.5 0 0 1 .708.708l-4 4a.5.5 0 0 1-.708 0l-4-4a.5.5 0 0 1 .708-.708L4 13.293V1.5a.5.5 0 0 1 .5-.5"
          />
        </svg>
      </button>
    </div>
  );
}

export default ColumnName;
