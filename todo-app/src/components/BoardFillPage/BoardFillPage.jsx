import BoardColumn from "../BoardColumn/BoardColumn";
import "./boardFillPage.css";
import { DragDropContext } from "@hello-pangea/dnd";

function BoardFillPage(props) {
  return (
    <DragDropContext onDragEnd={props.onDragEnd}>
      <div className="boardFillPage-container">
        <div className="boardFillPage-items">
          {props.columns.map((column) => (
            <BoardColumn
              key={column.id}
              column={column}
              colorByColumn={props.colorByColumn}
              setColumnColor={props.setColumnColor}
              activeBoardId={props.activeBoardId}
              openEditModalPage={props.openEditModalPage}
              openTaskModalPage={props.openTaskModalPage}
            />
          ))}
          <div>
            <button
              type="button"
              className="boardFillPage-newColumn-tile"
              onClick={props.openAddNewColumnModalPage}
            >
              + New Column
            </button>
          </div>
        </div>
      </div>
    </DragDropContext>
  );
}

export default BoardFillPage;
