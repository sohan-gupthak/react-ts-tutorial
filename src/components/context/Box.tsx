import { useContext } from "react";
import { ThemeContext } from "./ThemeContext";

export const Box = () => {
  const theme = useContext(ThemeContext);
  return (
    <div style={{ backgroundColor: theme.primary.main }}>
      <h1 style={{ color: theme.primary.text }}>Theme Context</h1>
    </div>
  );
};
