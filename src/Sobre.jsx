import { Link } from 'react-router-dom';

export default function Sobre() {
  return (
    <div>
      <h2>Tela Sobre</h2>
      <p>Esta é a segunda tela do aplicativo.</p>
      <Link to="/">
        <button>Voltar para a Home</button>
      </Link>
    </div>
  );
}