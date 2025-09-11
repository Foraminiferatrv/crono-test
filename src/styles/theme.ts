import { createTheme } from "@mui/material";

export const theme = createTheme({
  components: {
    MuiTooltip: {
      styleOverrides: {
        tooltip: {
          background: "#151618",
          textAlign: "center",
          fontSize: "12px",
          lineHeight: "16px",
          fontWeight: "500",
          verticalAlign: "middle",
          padding: "8px 16px",
          fontStyle: "medium",
          color: "#FFFFFF",
        },
        arrow: {
          color: "#151618",
        },
      },
    },
  },
  palette: {
    primary: {
      main: "#0A9B94",
    },
    secondary: {
      main: "#F9BB06",
      contrastText: "#fff",
    },
  },
});