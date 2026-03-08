const buttonPrimaryStyle = {
  backgroundColor: "blue",
  color: "white",
  margin: "10px",
  borderRadius: "5px",
  border: "none",
  height: "30px",
  minWidth: "50px",
  cursor: "pointer",
};
const buttonSecondaryStyle = {
  backgroundColor: "#e0e0e0",
  color: "#343434",
  margin: "10px",
  borderRadius: "5px",
  border: "none",
  height: "30px",
  minWidth: "50px",
  cursor: "pointer",
};

function Button({
  type,
  text = "No text provided",
  action = () => alert("Function not provided"),
}) {
  return (
    <button
      style={
        type === "primary"
          ? buttonPrimaryStyle
          : {
              ...buttonSecondaryStyle,
              backgroundColor: "#bdbcbc",
              padding: "10px 20px",
            }
      }
      /*className={
            props.type === 'primary'
            ? 'button-primary'
            : 'button-secondary'
           }*/

      onClick={action}
    >
      {text}
    </button>
  );
}

export default Button;
