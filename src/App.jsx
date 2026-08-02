// When a component is exported as default, you import it without curly braces.
import Counter from "./components/Counter";
function App() {
  return (
    <div>
      <Counter />
    </div>
  );
}
export default App;