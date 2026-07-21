import { Link } from "react-router-dom"

export const Page404 = () =>{
  return(
    <>
      <h1>Página não encontrada</h1>
      <Link to={"/"}>Volte para o Início</Link>
    </>
  )
}