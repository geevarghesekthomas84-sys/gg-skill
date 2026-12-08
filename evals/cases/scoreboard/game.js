export function initialGame() {
  return { score: 0, playing: true };
}

export function eatFood(game) {
  return { ...game, score: game.score + 1 };
}

export function restart() {
  return initialGame();
}

export function render(game, scoreElement) {
  scoreElement.textContent = String(game.score);
}
