import HideSidebar from "../HideSidebar/HideSidebar";
import "./showSidebar.css";

function ShowSidebar({ hideSidebar }) {
  return (
    <div className="hiddenSidebar-container">
      <HideSidebar onClick={hideSidebar} />
    </div>
  );
}

export default ShowSidebar;
