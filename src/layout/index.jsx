import { Link, Outlet } from "react-router-dom";

export const Layout = () => {
  return (
    <>
      <header>
        <img src="" alt="" />
        <nav>
          <ul>
            <li>
              <Link to={"/"}>Início</Link>
            </li>
            <li>
              <Link to={"/animes"}>Animes</Link>
            </li>
            <li>
              <Link to={"/personagens"}>Personagens</Link>
            </li>
          </ul>
        </nav>
      </header>

      <main>
        <Outlet/>
      </main>

      <footer>
        <p>Todos os Direitos Reservados</p>
        <p>Desenvolvido por: Abelardo Jr</p>
      </footer>
    </>
  );
};
