import { tipoPlaca, formatarPlaca, CORES_DE_ALUGUEL } from '../../lib/placa';

// Selo da placa no formato da placa real (o mesmo dos apps):
// - Mercosul: fundo branco, faixa azul "BRASIL" e letras vermelhas (aluguel) ou pretas.
// - Antiga: fundo vermelho com letras brancas (aluguel) ou branco com letras pretas.
// - Não reconhecida: o texto como está, numa moldura simples.
// A placa continua branca/vermelha no tema escuro, como a placa de verdade.
export default function Placa({ placa, size = 'md', className = '' }) {
  if (!placa) return null;
  const tipo = tipoPlaca(placa);
  const texto = formatarPlaca(placa);
  const sm = size === 'sm';
  const largura = sm ? 'w-24' : 'w-36';
  const fonte = sm ? 'text-sm' : 'text-lg';
  const base = `inline-flex shrink-0 flex-col overflow-hidden rounded-md border-2 border-[#0b0b0b] font-mono font-bold tracking-widest ${className}`;

  if (tipo === 'mercosul') {
    return (
      <span className={`${base} ${largura} bg-white`} title={`Placa Mercosul ${texto}`}>
        <span className={`bg-[#003399] text-center font-sans font-extrabold tracking-[0.2em] text-white ${sm ? 'text-[6px] leading-[9px]' : 'text-[8px] leading-[11px]'}`}>BRASIL</span>
        <span className={`text-center ${fonte} ${sm ? 'leading-5' : 'leading-7'} ${CORES_DE_ALUGUEL ? 'text-[#c8102e]' : 'text-[#0b0b0b]'}`}>{texto}</span>
      </span>
    );
  }

  if (tipo === 'antiga') {
    return (
      <span
        className={`${base} ${largura} text-center ${fonte} ${sm ? 'py-0.5' : 'py-1'} ${CORES_DE_ALUGUEL ? 'bg-[#c8102e] text-white' : 'bg-white text-[#0b0b0b]'}`}
        title={`Placa ${texto}`}
      >
        {texto}
      </span>
    );
  }

  return (
    <span className={`${base} bg-white px-2.5 py-0.5 text-[#0b0b0b] ${fonte}`} title={`Placa ${texto}`}>{texto}</span>
  );
}
