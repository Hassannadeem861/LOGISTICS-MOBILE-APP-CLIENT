import { Provider } from "react-redux";
import Navigator from "./Navigation/AppNavigator.js";
import store from "./Redex/Store.js";
import AppNavigationWrapper from "./AppNavigatorWrapper/AppNavigatorWrapper.js";
import Toast from "react-native-toast-message";
import AppInit from "./Components/AppInit.jsx";

function App() {
  return (
    <Provider store={store}>
      <AppNavigationWrapper />
      <AppInit />
      <Toast />
    </Provider>
  );
  {/* <Navigator /> */}
}

export default App;
