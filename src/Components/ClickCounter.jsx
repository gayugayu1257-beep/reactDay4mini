const ClickCounter = ({ onButtonClick }) => {
  return (
    <button className="btn" onClick={onButtonClick}>
      Click Me
    </button>
  );
};

export default ClickCounter;
