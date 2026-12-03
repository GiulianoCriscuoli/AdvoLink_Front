// Loader em CSS puro (estilos em css/loader.css), sem styled-components:
// a biblioteca inteira ia para o navegador só por causa deste componente.
import "@/css/loader.css";

// label: texto curto dentro do círculo (cabe ~9 caracteres)
const Loader = ({ label = "Aguarde..." }: { label?: string }) => {
  return (
    <div className="loader-center" role="status" aria-live="polite">
      <div className="loader-circle-9">
        {label}
        <span aria-hidden />
      </div>
    </div>
  );
};

export default Loader;
