import "./app.css";
import EmptySpace from "./components/EmptySpace/EmptySpace";
import BoardFillPage from "./components/BoardFillPage/BoardFillPage";
import Header from "./components/Header/Header";
import Sidebar from "./components/Sidebar/Sidebar";
import ShowSidebar from "./components/ShowSidebar/ShowSidebar";
import AddTaskModalPage from "./components/modals/AddTaskModalPage";
import TaskModalPage from "./components/modals/TaskModalPage";
import EditModalPage from "./components/modals/EditModalPage";
import DeleteTaskModalPage from "./components/modals/DeleteTaskModalPage";
import DeleteBoardModalPage from "./components/modals/DeleteBoardModalPage";
import EditBoardModalPage from "./components/modals/EditBoardModalPage";
import AddNewColumnModalPage from "./components/modals/AddNewColumnModalPage";
import AddNewBoardModalPage from "./components/modals/AddNewBoardModalPage";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import { useState, useEffect } from "react";
import Data from "../data.json";
import ensureTaskIds from "../src/utils/ensureTaskIds.js";

function App() {
  const [data, setData] = useState(() => {
    try {
      const dataFromLocalStorage = localStorage.getItem("dataFromLocalStorage");
      const initialData =
        dataFromLocalStorage !== null ? JSON.parse(dataFromLocalStorage) : Data;
      return ensureTaskIds(initialData);
    } catch {
      return ensureTaskIds(Data);
    }
  });
  useEffect(() => {
    localStorage.setItem("dataFromLocalStorage", JSON.stringify(data));
  }, [data]);
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "light" || savedTheme === "dark") {
      return savedTheme;
    }
    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  });
  useEffect(() => {
    localStorage.setItem("theme", theme);
    document.documentElement.dataset.theme = theme;
    document.documentElement.setAttribute("data-bs-theme", theme);
  }, [theme]);
  const [isAddNewTaskOPen, setIsAddNewTaskOPen] = useState(false);
  const [isTaskOPen, setisTaskOPen] = useState(false);
  const [isEditTaskOPen, setIsEditTaskOPen] = useState(false);
  const [isDeleteTaskOpen, setIsDeleteTaskOpen] = useState(false);
  const [activeBoardBtn, setActiveBoardBtn] = useState(null);
  const [activeBoardId, setActiveBoardId] = useState(data.boards[0]?.id);
  const [isDeleteBoardOpen, setIsDeleteBoardOpen] = useState(false);
  const [isEditBoardOpen, setIsEditBoardOpen] = useState(false);
  const [isAddNewColumnOpen, setIsAddNewColumnOpen] = useState(false);
  const [isAddNewBoardOpen, setIsAddNewBoardOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const activeBoard = data.boards.find((board) => board.id === activeBoardId);
  const [colorByColumn, setColumnByColor] = useState(() => {
    try {
      const savedColumnColor = localStorage.getItem("colorByColumn");
      if (savedColumnColor) {
        return JSON.parse(savedColumnColor);
      }
    } catch {
      // corrupted value: fall back to {}
    }
    return {};
  });
  useEffect(() => {
    localStorage.setItem("colorByColumn", JSON.stringify(colorByColumn));
  }, [colorByColumn]);
  const setColumnColor = (boardId, columnId, color) => {
    const objectKey = `${boardId}:${columnId}`;
    setColumnByColor((prev) => ({
      ...prev,
      [objectKey]: color,
    }));
  };
  const [selectedTask, setSelectedTask] = useState({
    id: "",
    title: "",
    description: "",
    status: "",
    date: "",
    subtasks: [{ title: "", isCompleted: false, id: crypto.randomUUID() }],
  });

  const addTask = (newTask, taskStatus) => {
    setData((prev) => {
      const updatedBoards = prev.boards.map((board) => {
        if (board.id !== activeBoardId) {
          return board;
        }
        const updatedColumns = board.columns.map((column) => {
          if (column.name !== taskStatus) {
            return column;
          }
          return {
            ...column,
            tasks: [...column.tasks, newTask],
          };
        });
        return {
          ...board,
          columns: updatedColumns,
        };
      });
      return {
        ...prev,
        boards: updatedBoards,
      };
    });
  };

  const editTask = (selectedTaskId, editedTask, taskStatus, oldTaskStatus) => {
    setData((prev) => {
      const editedBoards = prev.boards.map((board) => {
        if (board.id !== activeBoardId) {
          return board;
        }
        const oldColumn = board.columns.find(
          (column) => column.name === oldTaskStatus,
        );
        const originalTask = oldColumn?.tasks.find(
          (task) => task.id === selectedTaskId,
        );
        const editedColumns = board.columns.map((column) => {
          if (column.name !== taskStatus) {
            return {
              ...column,
              tasks: column.tasks.filter((task) => task.id !== selectedTaskId),
            };
          } else {
            const editedTasks = column.tasks.map((task) => {
              if (task.id !== selectedTaskId) {
                return task;
              } else {
                return {
                  ...task,
                  ...editedTask,
                };
              }
            });
            return {
              ...column,
              tasks:
                oldTaskStatus === taskStatus
                  ? editedTasks
                  : [...editedTasks, { ...originalTask, ...editedTask }],
            };
          }
        });
        return {
          ...board,
          columns: editedColumns,
        };
      });
      return {
        ...prev,
        boards: editedBoards,
      };
    });
  };

  const deleteTask = (selectedTaskId, taskStatus) => {
    setData((prev) => {
      const updatedBoards = prev.boards.map((board) => {
        if (board.id !== activeBoardId) {
          return board;
        }
        const updatedColumns = board.columns.map((column) => {
          if (column.name !== taskStatus) {
            return column;
          }
          return {
            ...column,
            tasks: column.tasks.filter((task) => task.id !== selectedTaskId),
          };
        });
        return {
          ...board,
          columns: updatedColumns,
        };
      });
      return {
        ...prev,
        boards: updatedBoards,
      };
    });
    setIsDeleteTaskOpen(false);
  };

  const toggleSubtask = (selectedTaskId, taskStatus, subtaskId) => {
    setData((prev) => {
      const updatedBoards = prev.boards.map((board) => {
        if (board.id !== activeBoardId) {
          return board;
        }
        const updatedColumns = board.columns.map((column) => {
          if (column.name !== taskStatus) {
            return column;
          }
          const updatedTasks = column.tasks.map((task) => {
            if (task.id !== selectedTaskId) {
              return task;
            }
            const updatedSubtasks = task.subtasks.map((subtask) => {
              if (subtask.id !== subtaskId) {
                return subtask;
              }
              return { ...subtask, isCompleted: !subtask.isCompleted };
            });
            return {
              ...task,
              subtasks: updatedSubtasks,
            };
          });
          return {
            ...column,
            tasks: updatedTasks,
          };
        });
        return {
          ...board,
          columns: updatedColumns,
        };
      });
      return {
        ...prev,
        boards: updatedBoards,
      };
    });
    setSelectedTask((prev) => ({
      ...prev,
      subtasks: prev.subtasks.map((subtask) => {
        if (subtask.id !== subtaskId) {
          return subtask;
        }
        return { ...subtask, isCompleted: !subtask.isCompleted };
      }),
    }));
  };

  const toggleTheme = () =>
    setTheme((prev) => (prev === "light" ? "dark" : "light"));

  const deleteBoard = () => {
    const remainBoards = data.boards.filter(
      (board) => board.id !== activeBoardId,
    );
    setData((prev) => {
      const newBoardsSet = prev.boards.filter(
        (board) => board.id !== activeBoardId,
      );
      return {
        ...prev,
        boards: newBoardsSet,
      };
    });
    setActiveBoardId(remainBoards[0]?.id);
    setIsDeleteBoardOpen(false);
  };

  const editBoard = (newBoardName, newColumns) => {
    setData((prev) => ({
      ...prev,
      boards: prev.boards.map((board) => {
        return board.id !== activeBoardId
          ? board
          : {
              ...board,
              name: newBoardName,
              columns: newColumns.map((column) => ({
                ...column,
                tasks: column.tasks.map((task) => {
                  return task && { ...task, status: column.name };
                }),
              })),
            };
      }),
    }));
  };

  const addColumn = (newColumn) => {
    setData((prev) => ({
      ...prev,
      boards: prev.boards.map((board) =>
        board.id !== activeBoardId
          ? board
          : { ...board, columns: [...board.columns, newColumn] },
      ),
    }));
  };

  const addBoard = (newBoard) => {
    setData((prev) => ({
      ...prev,
      boards: [...prev.boards, newBoard],
    }));
    setActiveBoardId(newBoard.id);
  };

  const changeTaskColumn = (taskId, oldTaskStatus, newTaskStatus) => {
    if (oldTaskStatus === newTaskStatus) return;
    setData((prev) => {
      const updatedBoards = prev.boards.map((board) => {
        if (board.id !== activeBoardId) {
          return board;
        }
        const oldColumn = board.columns.find(
          (column) => column.name === oldTaskStatus,
        );
        const taskToMove = oldColumn.tasks.find((task) => task.id === taskId);
        const updatedColumns = board.columns.map((column) => {
          if (column.name === oldTaskStatus) {
            return {
              ...column,
              tasks: column.tasks.filter((task) => task.id !== taskId),
            };
          }
          if (column.name === newTaskStatus) {
            return {
              ...column,
              tasks: [
                ...column.tasks,
                { ...taskToMove, status: newTaskStatus },
              ],
            };
          }
          return column;
        });
        return { ...board, columns: updatedColumns };
      });
      return { ...prev, boards: updatedBoards };
    });
    setSelectedTask((prev) => ({
      ...prev,
      status: newTaskStatus,
    }));
  };

  const handleDragEnd = (result) => {
    const { draggableId, source, destination } = result;
    if (!destination) return;
    if (destination.droppableId === source.droppableId) return;

    setData((prev) => {
      const updatedBoards = prev.boards.map((board) => {
        if (board.id !== activeBoardId) {
          return board;
        }
        const fromColumn = board.columns.find(
          (column) => String(column.id) === source.droppableId,
        );
        const toColumn = board.columns.find(
          (column) => String(column.id) === destination.droppableId,
        );
        const taskToMove = fromColumn?.tasks.find(
          (task) => String(task.id) === draggableId,
        );
        if (!fromColumn || !toColumn || !taskToMove) {
          return board;
        }

        const updatedColumns = board.columns.map((column) => {
          if (String(column.id) === source.droppableId) {
            return {
              ...column,
              tasks: column.tasks.filter(
                (task) => String(task.id) !== draggableId,
              ),
            };
          }
          if (String(column.id) === destination.droppableId) {
            return {
              ...column,
              tasks: [
                ...column.tasks,
                { ...taskToMove, status: toColumn.name },
              ],
            };
          }
          return column;
        });
        return { ...board, columns: updatedColumns };
      });
      return { ...prev, boards: updatedBoards };
    });
  };

  return (
    <div className="app-body">
      <div
        className={isSidebarOpen ? "app-container" : "app-container-noSidebar"}
      >
        {isSidebarOpen ? (
          <Sidebar
            activeBoardId={activeBoardId}
            data={data}
            setActiveBoardBtn={setActiveBoardBtn}
            setActiveBoardId={setActiveBoardId}
            theme={theme}
            toggleTheme={toggleTheme}
            setIsAddNewBoardOpen={setIsAddNewBoardOpen}
            hideSidebar={() => setIsSidebarOpen(false)}
            isSidebarOpen={isSidebarOpen}
          />
        ) : (
          <ShowSidebar hideSidebar={() => setIsSidebarOpen(true)} />
        )}
        <div className="app-items">
          <Header
            activeBoardName={activeBoard?.name}
            setIsDeleteBoardOpen={setIsDeleteBoardOpen}
            setIsEditBoardOpen={setIsEditBoardOpen}
            modalPageName={() => setIsAddNewTaskOPen(true)}
            activeBoard={activeBoard}
          />
          {activeBoard ? (
            <BoardFillPage
              activeBoardId={activeBoardId}
              columns={activeBoard.columns}
              colorByColumn={colorByColumn}
              setColumnColor={setColumnColor}
              openTaskModalPage={(
                id,
                title,
                description,
                status,
                date,
                subtasks,
              ) => {
                setisTaskOPen(true);
                setSelectedTask({
                  id: id,
                  title: title,
                  description: description,
                  status: status,
                  date: date,
                  subtasks: subtasks,
                });
              }}
              selectedTask={selectedTask}
              openAddNewColumnModalPage={() => setIsAddNewColumnOpen(true)}
              onDragEnd={handleDragEnd}
            />
          ) : (
            <EmptySpace />
          )}
        </div>
      </div>
      {isAddNewTaskOPen && activeBoard && (
        <AddTaskModalPage
          closeModal={() => setIsAddNewTaskOPen(false)}
          columns={activeBoard.columns}
          addTask={addTask}
        />
      )}
      {isEditTaskOPen && (
        <EditModalPage
          closeModal={() => setIsEditTaskOPen(false)}
          columns={activeBoard.columns}
          setSelectedTask={setSelectedTask}
          selectedTask={selectedTask}
          editTask={editTask}
        />
      )}
      {isTaskOPen && (
        <TaskModalPage
          activeBoardId={activeBoardId}
          closeModal={() => setisTaskOPen(false)}
          columns={activeBoard.columns}
          setSelectedTask={setSelectedTask}
          selectedTask={selectedTask}
          openEditModalPage={(
            id,
            title,
            description,
            status,
            date,
            subtasks,
          ) => {
            setisTaskOPen(false);
            setIsEditTaskOPen(true);
            setSelectedTask({
              id: id,
              title: title,
              description: description,
              status: status,
              date: date,
              subtasks: subtasks,
            });
          }}
          setisTaskOPen={setisTaskOPen}
          setIsDeleteTaskOpen={setIsDeleteTaskOpen}
          toggleSubtask={toggleSubtask}
          changeTaskColumn={changeTaskColumn}
        />
      )}
      {isDeleteTaskOpen && (
        <DeleteTaskModalPage
          closeModal={() => setIsDeleteTaskOpen(false)}
          selectedTask={selectedTask}
          deleteTask={deleteTask}
        />
      )}
      {isDeleteBoardOpen && (
        <DeleteBoardModalPage
          closeModal={() => setIsDeleteBoardOpen(false)}
          activeBoardName={activeBoard?.name}
          deleteBoard={deleteBoard}
        />
      )}
      {isEditBoardOpen && activeBoard && (
        <EditBoardModalPage
          closeModal={() => setIsEditBoardOpen(false)}
          activeBoard={activeBoard}
          editBoard={editBoard}
        />
      )}
      {isAddNewColumnOpen && (
        <AddNewColumnModalPage
          closeModal={() => setIsAddNewColumnOpen(false)}
          addColumn={addColumn}
          columns={activeBoard.columns}
        />
      )}
      {isAddNewBoardOpen && (
        <AddNewBoardModalPage
          closeModal={() => setIsAddNewBoardOpen(false)}
          addBoard={addBoard}
        />
      )}
    </div>
  );
}

export default App;
