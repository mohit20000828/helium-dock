import { Layout } from "../../components/Layout";

export function VoiceTrainer() {
  return (
    <div className="space-y-6" data-ocid="voice_trainer.player">
      <h2 className="font-display font-semibold text-foreground">
        Voice Trainer
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl">
        {["Sa", "Re", "Ga", "Ma", "Pa", "Dha", "Ni", "Sa'"].map((swara, i) => (
          <div
            key={swara}
            className="border border-border rounded-xl p-4 bg-gradient-to-br from-muted/40 to-muted/10 flex items-center gap-3"
            data-ocid={`voice_trainer.swara.${i + 1}`}
          >
            <div className="w-10 h-10 rounded-full gradient-primary-bg flex items-center justify-center text-primary-foreground font-display font-bold">
              {swara[0]}
            </div>
            <div>
              <p className="font-semibold text-foreground text-sm">{swara}</p>
              <p className="text-xs text-muted-foreground">Practice tone</p>
            </div>
          </div>
        ))}
      </div>
      <p className="text-xs text-muted-foreground">
        Vocal exercises · Pitch visualization · Sargam guided practice
      </p>
    </div>
  );
}
