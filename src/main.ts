import '/scss/main.scss'



type Theme = 'projects' | 'game' | 'food' | 'code';
type Player = 'blue' | 'orange';
type BoardSize = '16cards' | '24cards' | '36cards';

interface GameSettings {
    theme: Theme | null;
    player: Player | null;
    size: BoardSize | null;
}


const THEME_LABELS: Record<Theme, string> = {
    projects: 'DA Theme',
    game: 'Gaming Theme',
    food: 'Food Theme',
    code: 'Code Theme',
};

const PLAYER_LABELS: Record<Player, string> = {
    blue: 'Blue Player',
    orange: 'Orange Player',
};

const SIZE_LABELS: Record<BoardSize, string> = {
    '16cards': '16 Cards',
    '24cards': '24 Cards',
    '36cards': '36 Cards',
};




const THEME_IMAGES: Record<Theme, string> = {
    projects: '/assets/img/daTheme.svg',
    game: '/assets/img/gameThemePreview.svg',
    food: '/assets/img/foodThemePreview.svg',
    code: '/assets/img/codeTheme.svg'
};


const gameSettings: GameSettings = {
    theme: null,
    player: null,
    size: null,
};


const form = document.getElementById('settings-form') as HTMLFormElement | null;
const previewImg = document.getElementById('theme-preview-img') as HTMLImageElement | null;
const themeSpan = document.getElementById('theme-span') as HTMLSpanElement | null;
const playerSpan = document.getElementById('player-span') as HTMLSpanElement | null;
const boardSizeSpan = document.getElementById('board-size-span') as HTMLSpanElement | null;
const startButton = document.getElementById('start-memory-button') as HTMLAnchorElement | null;






function isSettingsComplete(): boolean {
    return gameSettings.theme !== null && gameSettings.player !== null && gameSettings.size !== null;
}

function updatePreviewUI(): void {
   
    if (gameSettings.theme) {
        if (previewImg) {
            previewImg.src = THEME_IMAGES[gameSettings.theme];
            previewImg.alt = `${gameSettings.theme} theme preview`;
        }
        if (themeSpan) {
            themeSpan.textContent = THEME_LABELS[gameSettings.theme];
        }
    }

  
    if (gameSettings.player && playerSpan) {
        playerSpan.textContent = PLAYER_LABELS[gameSettings.player];
    }

  
    if (gameSettings.size && boardSizeSpan) {
        boardSizeSpan.textContent = SIZE_LABELS[gameSettings.size];
    }

  
    if (startButton) {
        startButton.classList.toggle('is-disabled', !isSettingsComplete());
    }
}

form?.addEventListener('change', (event: Event) => {
    const target = event.target as HTMLInputElement;
    if (!target || target.type !== 'radio') return;

    const { name, value } = target;

    if (name === 'theme') {
        gameSettings.theme = value as Theme;
    } else if (name === 'player') {
        gameSettings.player = value as Player;
    } else if (name === 'size') {
        gameSettings.size = value as BoardSize;
    }

    updatePreviewUI();
});


updatePreviewUI();