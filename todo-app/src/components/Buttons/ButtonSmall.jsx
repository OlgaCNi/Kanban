import "./buttonSmall.css";

function ButtonSmall(props) {
  return (
    <button
      onClick={props.onClick}
      className={`buttonSmall ${props.option}`}
      type="button"
      disabled={props.disabled}
    >
      {props.text}
    </button>
  );
}

export default ButtonSmall;
