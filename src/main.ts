import '/scss/main.scss'


// 1. Typen für deine Einstellungen definieren
type Theme = 'datheme' | 'game' | 'food'  | 'code'; 
type Player = 'blue' | 'orange';
type BoardSize = '16cards' | '24cards' | '36cards';    

interface GameSettings {
  theme: Theme;
  player: Player;
  size: BoardSize;
}


const THEME_IMAGES: Record<Theme, string> = {
  datheme: 'public/assets/img/daTheme.svg',
  game: 'public/assets/img/gameThemePreview.svg',
  food: 'public/assets/img/foodThemePreview.svg',
    code: 'public/assets/img/codeTheme.svg',
};


const gameSettings: GameSettings = {
  theme: 'code',
  player: 'blue',
  size: '16cards',
};


const form = document.getElementById('settings-form') as HTMLFormElement | null;
const previewImg = document.getElementById('theme-preview-img') as HTMLImageElement | null;


function updatePreview(theme: Theme): void {
  if (!previewImg) return;
  previewImg.src = THEME_IMAGES[theme];
  previewImg.alt = `${theme} theme preview`;
}


form?.addEventListener('change', (event: Event) => {
  const target = event.target as HTMLInputElement;

  if (!target || target.type !== 'radio') return;

  const { name, value } = target;


  if (name === 'theme') {
    gameSettings.theme = value as Theme;
    updatePreview(gameSettings.theme);
  } else if (name === 'player') {
    gameSettings.player = value as Player;
  } else if (name === 'size') {
    gameSettings.size = value as BoardSize;
  }

  console.log('Aktuelle Settings:', gameSettings);
});