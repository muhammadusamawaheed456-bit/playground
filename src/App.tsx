import Modal from "./components/Modal";
import Tabs from "./components/Tabs";
import Disclosure from "./components/Disclosure";

function App() {
  return (
    <div className="p-10 space-y-12">
      <h1 className="text-4xl font-bold">
        Accessibility Playground
      </h1>

      <Modal />
      <Tabs />
      <Disclosure />
    </div>
  );
}

export default App;