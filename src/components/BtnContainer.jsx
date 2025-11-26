import styles from "./BtnContainer.module.css";

function BtnContainer({ chars, handleInputValue }) {
  return (
    <div className={styles.container}>
      {chars.map((element) => (
        <button
          key={element}
          className={styles.btnStyle}
          onClick={() => handleInputValue(element)}
        >
          {element}
        </button>
      ))}
    </div>
  );
}

export default BtnContainer;
