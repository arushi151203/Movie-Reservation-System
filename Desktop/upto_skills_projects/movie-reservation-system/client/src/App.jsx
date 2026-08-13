import MyBookings from "./pages/MyBookings/MyBookings";
import { Toaster } from "react-hot-toast";

function App() {
  return (
    <>
      <MyBookings />
      <Toaster position="top-right" />
    </>
  );
}

export default App;