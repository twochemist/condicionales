// ---- Imagenes de cartas----
const BACK_URL = "https://raw.githubusercontent.com/Lemoncode/fotos-ejemplos/main/cartas/back.jpg";

const CARD_IMAGE_BY_VALUE: Record<number, string> = {
  1: "https://raw.githubusercontent.com/Lemoncode/fotos-ejemplos/main/cartas/copas/1_as-copas.jpg",
  2: "https://raw.githubusercontent.com/Lemoncode/fotos-ejemplos/main/cartas/copas/2_dos-copas.jpg",
  3: "https://raw.githubusercontent.com/Lemoncode/fotos-ejemplos/main/cartas/copas/3_tres-copas.jpg",
  4: "https://raw.githubusercontent.com/Lemoncode/fotos-ejemplos/main/cartas/copas/4_cuatro-copas.jpg",
  5: "https://raw.githubusercontent.com/Lemoncode/fotos-ejemplos/main/cartas/copas/5_cinco-copas.jpg",
  6: "https://raw.githubusercontent.com/Lemoncode/fotos-ejemplos/main/cartas/copas/6_seis-copas.jpg",
  7: "https://raw.githubusercontent.com/Lemoncode/fotos-ejemplos/main/cartas/copas/7_siete-copas.jpg",
  10: "https://raw.githubusercontent.com/Lemoncode/fotos-ejemplos/main/cartas/copas/10_sota-copas.jpg",
  11: "https://raw.githubusercontent.com/Lemoncode/fotos-ejemplos/main/cartas/copas/11_caballo-copas.jpg",
  12: "https://raw.githubusercontent.com/Lemoncode/fotos-ejemplos/main/cartas/copas/12_rey-copas.jpg",
};

const VALID_VALUES: number[] = [1, 2, 3, 4, 5, 6, 7, 10, 11, 12];

// ---- Estado del juego ----
let score = 0;
let gameOver = false;

// ----constantes lógica juego ----
const randomInt = (min: number, max: number): number =>
  Math.floor(Math.random() * (max - min + 1)) + min;

const dameCarta = (): number => {

const idx = randomInt(0, VALID_VALUES.length - 1);    
return VALID_VALUES[idx];
};

const valorCarta = (carta: number): number => (carta >= 10 ? 0.5 : carta);

const evaluarPlantarse = (p: number): string => {
  if (p < 4) return "Has sido muy conservador";
  if (p === 5) return "Te ha entrado el canguelo eh?";
  if (p === 6 || p === 7) return "Casi casi...";
  if (p === 7.5) return "¡Lo has clavado! ¡Enhorabuena!";
  return "Te has plantado.";
};

// ---- interfaz usuario ----
const $ = <T extends HTMLElement>(id: string): T => {
  const el = document.getElementById(id);
  if (!el) throw new Error(`No existe #${id}`);
  return el as T;
};

const muestraPuntuacion = (): void => {
  $("scoreValue").textContent = score.toString();
};

const muestraCarta = (carta: number | null): void => {
  const img = $("cardImg") as HTMLImageElement;
  if (carta === null) {
    img.src = BACK_URL;
    return;
  }
  img.src = CARD_IMAGE_BY_VALUE[carta] ?? BACK_URL;
};

const muestraMensaje = (text: string): void => {
  $("message").textContent = text;
};

const setGameOverUI = (isOver: boolean): void => {
  ($("btnDraw") as HTMLButtonElement).disabled = isOver;
  ($("btnStand") as HTMLButtonElement).disabled = isOver;
  ($("btnNew") as HTMLButtonElement).hidden = !isOver;
};

// ---- Acciones juego ----
const onDraw = (): void => {
  if (gameOver) return;

  const carta = dameCarta();
  muestraCarta(carta);

  score = +(score + valorCarta(carta)).toFixed(1); 
  muestraPuntuacion();

  if (score > 7.5) {
    gameOver = true;
    muestraMensaje("🪦 GAME OVER. Te has pasado de 7,5.");
    setGameOverUI(true);
    return;
  }

  if (score === 7.5) {
    gameOver = true;
    muestraMensaje("¡Lo has clavado! ¡Enhorabuena!");
    setGameOverUI(true);
    return;
  }

  muestraMensaje("¿Pides otra carta o te plantas?");
};

const onStand = (): void => {
  if (gameOver) return;
  gameOver = true;
  muestraMensaje(evaluarPlantarse(score));
  setGameOverUI(true);
};

const nuevaPartida = (): void => {
  score = 0;
  gameOver = false;
  muestraCarta(null);
  muestraPuntuacion();
  muestraMensaje("");
  setGameOverUI(false);
};

// ---- Bootstrap ----
document.addEventListener("DOMContentLoaded", () => {
  // Estado inicial
  muestraCarta(null);
  muestraPuntuacion();
  setGameOverUI(false);

  ($("btnDraw") as HTMLButtonElement).addEventListener("click", onDraw);
  ($("btnStand") as HTMLButtonElement).addEventListener("click", onStand);
  ($("btnNew") as HTMLButtonElement).addEventListener("click", nuevaPartida);
});