const tips = [
  "流れのヨレ（反転流）にフライを通すと反応が出やすくなります。",
  "ティペットは細すぎると切れやすく、太すぎると見切られます。状況で使い分けましょう。",
  "フライを交換する前に、まずドリフトコースを5cmずらして試すのが効果的です。",
  "朝一番と夕まずめは魚の活性が上がるため、ドライフライが有効です。",
];

const tipEl = document.getElementById("tip");
const nextTipButton = document.getElementById("next-tip");

function showRandomTip() {
  const randomIndex = Math.floor(Math.random() * tips.length);
  tipEl.textContent = tips[randomIndex];
}

nextTipButton.addEventListener("click", showRandomTip);
showRandomTip();
