import { Button } from "@/components/ui/button";
import { sendMessage } from "@/service_worker/protocol";
import "./App.css";

function App() {
  return (
    <div className="flex justify-around">
      <Button
        onClick={async () => {
          const [tab] = await chrome.tabs.query({
            active: true,
            currentWindow: true,
          });
          const capture = await sendMessage("capture", {
            tab,
            screen: 1,
          });

          console.log(capture);
        }}
      >
        Capture
      </Button>
      <Button onClick={async () => {}}>Ws</Button>
    </div>
  );
}

export default App;
