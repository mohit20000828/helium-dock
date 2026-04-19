const RAGAS = [
  {
    name: "Bhairavi",
    time: "Morning",
    mood: "Devotional & Melancholic",
    notes: "S r g M P d n",
  },
  {
    name: "Yaman",
    time: "Evening",
    mood: "Majestic & Romantic",
    notes: "S R G M# P D N",
  },
  {
    name: "Bhairav",
    time: "Dawn",
    mood: "Peaceful & Solemn",
    notes: "S r G M P d N",
  },
  {
    name: "Kafi",
    time: "Midnight",
    mood: "Romantic & Playful",
    notes: "S R g M P D n",
  },
  {
    name: "Bilawal",
    time: "Morning",
    mood: "Cheerful & Pure",
    notes: "S R G M P D N",
  },
  {
    name: "Asavari",
    time: "Afternoon",
    mood: "Sad & Serious",
    notes: "S R g M P d n",
  },
];

export function RagaTrainer() {
  return (
    <div className="space-y-5" data-ocid="raga_trainer.player">
      <h2 className="font-display font-semibold text-foreground">
        Raga Trainer
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-3xl">
        {RAGAS.map((raga, i) => (
          <div
            key={raga.name}
            className="border border-border rounded-xl p-4 bg-gradient-to-br from-muted/50 to-muted/10 space-y-2"
            data-ocid={`raga.card.${i + 1}`}
          >
            <div className="flex items-start justify-between">
              <h3 className="font-display font-semibold text-foreground">
                {raga.name}
              </h3>
              <span className="text-xs text-muted-foreground bg-muted/60 px-2 py-0.5 rounded-full border border-border">
                {raga.time}
              </span>
            </div>
            <p className="text-xs text-muted-foreground">{raga.mood}</p>
            <p className="text-xs font-mono text-primary bg-primary/10 px-2 py-1 rounded border border-primary/20">
              {raga.notes}
            </p>
          </div>
        ))}
      </div>
      <p className="text-xs text-muted-foreground">
        72 parent ragas · Aroha/Avaroha · Characteristic phrases
      </p>
    </div>
  );
}
