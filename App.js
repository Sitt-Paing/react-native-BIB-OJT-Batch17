import AppNavigator from "./src/navigation/navigator";
import { PersistGate } from "redux-persist/integration/react";
import { Provider } from "react-redux";
import { persister, store } from "./src/store/store";

export default function App() {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persister}>
        <AppNavigator />
      </PersistGate>
    </Provider>
  );
}