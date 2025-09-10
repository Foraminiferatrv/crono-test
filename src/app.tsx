import { AppRoutes } from "routes/app-routes.tsx";
import { ThemeProvider } from '@mui/material/styles';
import { theme } from "./styles/theme.ts";

function App() {

  return (
    <ThemeProvider theme={theme}>
      <AppRoutes />
    </ThemeProvider>
  );
}

export default App;
