import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import App from "./App";
import Validation from "./Validation";

const rootElement = document.getElementById("root");
const root = createRoot(rootElement);

root.render(
  <StrictMode>
    <Validation />
  </StrictMode>
);
