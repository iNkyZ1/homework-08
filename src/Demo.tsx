import { useLocalStorage } from "./hooks/useLocalStorage";

function Demo() {
  const [value, setItem, removeItem] = useLocalStorage("some-key");

  return (
    <div>
      <p>Значение из LocalStorage: {value ?? "нет значения"}</p>

      <div style={{ marginTop: "8px", display: "flex", gap: "8px" }}>
        <button onClick={() => setItem("new storage value")}>
          Задать значение
        </button>

        <button onClick={removeItem}>Удалить значение</button>
      </div>
    </div>
  );
}

export default Demo;
