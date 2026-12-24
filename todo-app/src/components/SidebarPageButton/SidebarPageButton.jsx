import "./SidebarPageButton.css";
import IconBoard from "../../assets/icon-board.svg?react"

function SidebarPageButton ({active, onClick, name}){
    return (
        <div>
            <button className={active ? "sidebarPageButton active" : "sidebarPageButton"} type="button" onClick={onClick} ><IconBoard className={active ? "activeIconBoard" : "unactiveIconBoard"} />{name}</button>
        </div>
    )
}

export default SidebarPageButton;