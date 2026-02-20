import { createContext, useReducer, useState } from "react";
import appReducer from "../reducer/appReducer";

export const AppContext = createContext();

const initialState = {
  tasks: []
};

export const AppProvider = ({ children }) => {
  const [theme, setTheme] = useState("light");
  const [state, dispatch] = useReducer(appReducer, initialState);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <AppContext.Provider
      value={{
        theme,
        toggleTheme,
        tasks: state.tasks,
        dispatch
      }}
    >
      {children}
    </AppContext.Provider>
  );
};