import styles from "./Display.module.css";

function Display({ inputValue }) {
  return (
    <div className={styles.display}>
      <input type="text" value={inputValue} readOnly placeholder="0" />
    </div>
  );
}

export default Display;
