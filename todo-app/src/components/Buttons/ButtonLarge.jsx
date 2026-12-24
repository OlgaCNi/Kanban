import "./buttonLarge.css"

function ButtonLarge(props) {
    return <button onClick={props.onClick} className={`buttonLarge ${props.option}`} type={props.type}>{props.text}</button>
}

export default ButtonLarge