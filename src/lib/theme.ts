// Chave da preferência de tema, guardada só no browser de quem visita.
export const THEME_KEY = 'shifted-tema';

// Modo apresentação (?apresentacao=1): fica ligado nesta aba até sair (sessionStorage), mesmo ao mudar de página.
export const PRESENTATION_KEY = 'shifted-apresentacao';
export const PRESENTATION_PARAM = 'apresentacao';

export const isPresenting = () => 'apresentacao' in document.documentElement.dataset;

export function savedTheme() {
  try {
    return localStorage.getItem(THEME_KEY);
  } catch {
    return null;
  }
}

// O tema escolhido neste browser ou, sem escolha, o do sistema
export function preferredTheme() {
  const saved = savedTheme();
  if (saved === 'dark' || saved === 'light') return saved;
  return matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}
