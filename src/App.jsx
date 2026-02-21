
import { Provider } from "react-redux";
import Body from "./Components/Body.jsx";
import appStore from "./utils/appStore.js";

function App() {
  return (
    <Provider store={appStore}><Body /> </Provider>
    // <Body /> till here everything was fine
  )
}

export default App;
