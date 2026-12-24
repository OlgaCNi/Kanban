import "./sidebar.css";
import logoDark from "../../assets/logo-dark.svg";
import SidebarPageButton from "../SidebarPageButton/SidebarPageButton";
import IconBoard from "../../assets/icon-board.svg?react";
import ThemeToggle from "../ThemeToggle/ThemeToggle";
import HideSidebar from "../HideSidebar/HideSidebar";

function Sidebar({
  data,
  activeBoardId,
  setActiveBoardBtn,
  setActiveBoardId,
  theme,
  toggleTheme,
  setIsAddNewBoardOpen,
  isSidebarOpen,
  hideSidebar,
}) {
  const boards = data.boards;
  return (
    <div className="sidebar-container">
      <div className="logo-item">
        <img className="logo" src={logoDark} alt="todolistlogo" />
      </div>
      <div className="sidebar-items">
        <h1 className="sidebar-heading">ALL BOARDS({data.boards.length})</h1>
        <div>
          {boards.map((board) => (
            <SidebarPageButton
              key={board.id}
              name={board.name}
              active={activeBoardId === board.id}
              onClick={() => {
                setActiveBoardBtn(board.name);
                setActiveBoardId(board.id);
              }}
              pageName={board.name}
            />
          ))}
        </div>
        <button
          className="createNewBoardButton"
          type="button"
          onClick={() => setIsAddNewBoardOpen(true)}
        >
          <IconBoard className="iconBoardCreateNewBoard" />+ Create New Board
        </button>
      </div>
      <div className="sidebar-footer">
        <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
        <HideSidebar onClick={hideSidebar} isSidebarOpen={isSidebarOpen} />
      </div>
    </div>
  );
}

export default Sidebar;
