import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Inicio } from "./pages/Inicio";
import { Animes } from "./pages/Animes";
import { Personagens } from "./pages/Personagens";
import { Layout } from "./layout";
import { Page404 } from "./pages/Page404";
import { GlobalStyles } from "./utils/globalStyles";

function App() {
  return (
    <>
      <BrowserRouter>
        <GlobalStyles />
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Inicio />} />
            <Route path="animes" element={<Animes />} />
            <Route path="personagens" element={<Personagens />} />
            <Route path="*" element={<Page404 />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
