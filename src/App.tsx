import Sidebar from "./components/layout/Sidebar";
import cn from "./utils/cn";

function App() {
  console.log(cn("p-4 bg-blue-500", "p-6 bg-red-500"));
  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center">
      <Sidebar />
    </div>
  );
}

export default App;
