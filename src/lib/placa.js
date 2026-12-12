// Placas de veículo: modelo antigo (ABC1234) e Mercosul (ABC1D23).
// Só formata para exibir. O que está salvo no banco não muda.

// true: cores de placa de aluguel (táxi). false: preto e branco.
export const CORES_DE_ALUGUEL = true;

// Maiúsculas, só letras e números ("abc-1234" -> "ABC1234").
export const limparPlaca = (placa) =>
  String(placa ?? '').toUpperCase().replace(/[^A-Z0-9]/g, '');

// 'antiga', 'mercosul' ou null quando o texto não é uma placa reconhecida.
export const tipoPlaca = (placa) => {
  const p = limparPlaca(placa);
  if (/^[A-Z]{3}[0-9]{4}$/.test(p)) return 'antiga';
  if (/^[A-Z]{3}[0-9][A-Z][0-9]{2}$/.test(p)) return 'mercosul';
  return null;
};

// Antiga: ABC-1234. Mercosul: ABC1D23. Não reconhecida: como está, em maiúsculas.
export const formatarPlaca = (placa) => {
  const p = limparPlaca(placa);
  const tipo = tipoPlaca(p);
  if (tipo === 'antiga') return `${p.slice(0, 3)}-${p.slice(3)}`;
  if (tipo === 'mercosul') return p;
  return String(placa ?? '').trim().toUpperCase();
};
