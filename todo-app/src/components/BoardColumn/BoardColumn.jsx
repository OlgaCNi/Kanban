import ColumnName from "../ColumnName/ColumnName";
import BoardTask from "../BoardTask/BoardTask";
import "./boardColumn.css";
import { useState } from "react";
import { Draggable, Droppable } from "@hello-pangea/dnd";

function BoardColumn(props) {
  const [dateOrder, setDateOrder] = useState(true);
  const sortedTasks = [...props.column.tasks].sort((a, b) => {
    return dateOrder
      ? new Date(a.date) - new Date(b.date)
      : new Date(b.date) - new Date(a.date);
  });
  return (
    <div className="board-container">
      <div>
        <ColumnName
          columnName={props.column.name}
          numOfTasks={props.column.tasks.length}
          colorByColumn={props.colorByColumn}
          objectKey={`${props.activeBoardId}:${props.column.id}`}
          setColumnColor={props.setColumnColor}
          activeBoardId={props.activeBoardId}
          columnId={props.column.id}
          dateOrder={dateOrder}
          setDateOrder={setDateOrder}
        />
      </div>
      <Droppable droppableId={String(props.column.id)}>
        {(provided, snapshot) => (
          <div
            className={
              snapshot.isDraggingOver
                ? "boardTask-list boardTask-list-over"
                : "boardTask-list"
            }
            ref={provided.innerRef}
            {...provided.droppableProps}
          >
            {sortedTasks.map((task, index) => (
              <Draggable
                key={task.id}
                draggableId={String(task.id)}
                index={index}
              >
                {(provided, snapshot) => (
                  <BoardTask
                    task={task}
                    openEditModalPage={props.openEditModalPage}
                    openTaskModalPage={props.openTaskModalPage}
                    provided={provided}
                    snapshot={snapshot}
                  />
                )}
              </Draggable>
            ))}{" "}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </div>
  );
}

export default BoardColumn;
