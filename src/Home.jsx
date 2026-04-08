import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div>
      <h2>Tela Inicial (Home)</h2>
      <p>Bem-vindo à primeira tela!</p>
      {/* O Link substitui a tag <a> para não recarregar a página inteira */}
      <Link to="/sobre">
        <button>Ir para a tela Sobre</button>
      </Link>
    </div>
  );
}