import { useCallback, useContext } from "react";
import { GlobalContext } from "./context/global";
import { HomeView } from "./views";

function App() {
  const {view} = useContext(GlobalContext);

  const CurrentView = useCallback(() => {
    switch(view) {
      case "home": 
        return <HomeView />
      default:
        return <>wip</>  
    }
  }, [view])

  return (
    <>
      <div className="w-full h-screen text-ghost"
        style={{
          background: "linear-gradient(135deg, #0f0c29 0%, #201335 50%, #121212 100%)",
          backgroundAttachment: "fixed",
        }}
      >
        <CurrentView />
      </div>
    </>
  );
}

export default App;
