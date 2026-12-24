import "./buttonMedium.css";

function ButtonMedium(props) {
  return (
    <button
      onClick={props.onClick}
      className={`buttonMedium ${props.option}`}
      type="button"
      autoFocus={props.autoFocus}
    >
      {props.text}
    </button>
  );
}

export default ButtonMedium;
