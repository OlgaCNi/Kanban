import ButtonSmall from "../Buttons/ButtonSmall";
import "./header.css";

function Header(props) {
  return (
    <div className="header-container">
      <h1 className="headingXl headerHeading">{props.activeBoardName}</h1>
      <div className="header-items">
        <div id="header-items-btns">
          <ButtonSmall
            id="addNewTaskBtn"
            option="activeButton"
            text="+ Add New Task"
            onClick={props.modalPageName}
            disabled={!props.activeBoard}
          />
          <div>
            <button
              className="dotsButton"
              type="button"
              data-bs-toggle="dropdown"
              aria-expanded="false"
              aria-label="Board actions"
            >
              &#x22EE;
            </button>
            <ul className="dropdown-menu">
              <li>
                <button
                  type="button"
                  className="dropdown-item"
                  onClick={() => props.setIsEditBoardOpen(true)}
                  disabled={!props.activeBoard}
                >
                  Edit Board
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="dropdown-item"
                  onClick={() => {
                    props.setIsDeleteBoardOpen(true);
                  }}
                  disabled={!props.activeBoard}
                >
                  Delete Board
                </button>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Header;
