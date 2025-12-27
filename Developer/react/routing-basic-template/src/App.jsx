import Navbar from "./components/Navbar/Navbar";
import Routee from "./components/Routes/Routee";

const App = () => {
  return (
    <div className="app">
      <Navbar />

      <main className="app_main">
        <Routee />
      </main>
    </div>
  );
};

export default App;
