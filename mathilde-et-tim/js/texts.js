// Every sentence shown during the dive and the reveal. The title card text lives in index.html.

export const TEXTS = {
  intro: fishGoal => `Camille : « Nico veut ${fishGoal} poissons pour le repas de Noël, et il paraît qu'un coffre traîne tout au fond… »`,
  controlsTouch: "Glisse le doigt pour nager · bouton rond = harpon · les bulles redonnent de l'air",
  controlsKeyboard: "Flèches pour nager · espace = harpon · les bulles redonnent de l'air",

  enoughFishChestMissing: 'Trois poissons ! Reste le coffre, tout au fond.',
  enoughFishChestAboard: 'Le compte est bon, remonte au bateau !',
  chestGrabbed: "Le coffre ! Remonte-le jusqu'au bateau.",
  fishMissing: count => `Camille : « Super ! Encore ${count} poisson${count > 1 ? 's' : ''} pour le repas de Noël. »`,
  jellyfish: 'Aïe, une méduse !',
  outOfAir: "Plus d'air ! Camille te remonte au bateau…",

  chestOnSeabed: 'au fond',
  chestHeld: 'en main',
  chestAboard: 'à bord ✓',

  reveal: [
    { title: 'Bien joué !', text: "Les poissons sont au frais et le coffre est à bord. Voyons ce qu'il y a dedans…", button: 'Ouvrir le coffre' },
    { title: '🤿 Un baptême de plongée', text: 'Pour vous deux : une vraie plongée, avec de vraies bulles. Et vous ne descendrez pas seuls, on plonge avec vous ! La date et le lieu, on les choisit ensemble.', button: "Et ce n'est pas tout…" },
    { title: '🎮 Dave the Diver', text: "Pour vous entraîner d'ici là : le jeu arrive sur votre Switch 2. Au programme, poissons, harpon et sushis.", button: 'Suite' },
    { title: 'Joyeux Noël ! 🎄', text: "On vous embrasse très fort tous les deux, et on a déjà hâte d'être sous l'eau avec vous.", button: 'Rejouer' },
  ],
}
