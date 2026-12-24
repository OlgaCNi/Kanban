import IconHideSidebar from "../../assets/icon-hide-sidebar.svg?react";
import "./hideSidebar.css";

function HideSidebar(props) {
  return (
    <button
      type="button"
      className="hideSidebar-container"
      onClick={props.onClick}
    >
      <IconHideSidebar />
      {props.isSidebarOpen && <p className="hideSidebar">Hide Sidebar</p>}
    </button>
  );
}

export default HideSidebar;
