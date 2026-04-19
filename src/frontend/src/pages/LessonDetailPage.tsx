import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Link, useParams } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  BarChart2,
  BookOpen,
  CheckCircle2,
  Clock,
  Music,
  PlayCircle,
  Star,
} from "lucide-react";
import { motion } from "motion/react";
import { useEffect } from "react";
import { toast } from "sonner";
import { Layout } from "../components/Layout";
import { LESSONS } from "../data/lessons";
import {
  useGetLessonProgress,
  useMarkLessonComplete,
} from "../hooks/useQueries";

// ─── Rich per-lesson content ─────────────────────────────────────────────────

interface ContentSection {
  heading: string;
  body: string;
}
interface Exercise {
  title: string;
  steps: string[];
}
interface RelatedInstrument {
  id: string;
  name: string;
  emoji: string;
  reason: string;
}
interface LessonContent {
  sections: ContentSection[];
  exercises: Exercise[];
  relatedInstruments: RelatedInstrument[];
  youtubeId?: string;
}

const LESSON_CONTENT: Record<string, LessonContent> = {
  "intro-harmonium": {
    sections: [
      {
        heading: "Anatomy of the Harmonium",
        body: "The harmonium is a reed organ operated by a bellows that pumps air across metal reeds. The keyboard spans around 3½ octaves (typically C3–G6). You'll find white keys (shuddh swaras) and black keys (vikrit swaras — komal and tivra). The main bellow handle sits on the right; smaller drone stops open to sustain drones. Understanding each part before playing prevents bad habits.",
      },
      {
        heading: "Hand Position & Posture",
        body: "Sit cross-legged on the floor or on a chair with the harmonium at waist height. Right hand plays melody; left hand pumps the bellows in a smooth, continuous motion — never jerky. Keep your wrist relaxed, fingers curved, and thumb pointing upward. For beginners, pumping one firm stroke every 2–3 notes is a good rhythm. Avoid hunching: your spine should be straight and shoulders relaxed.",
      },
      {
        heading: "Playing Your First Sa Re Ga Ma",
        body: "Find the central C on your keyboard — this is your 'Sa' in the key of C. Moving right: C (Sa) – D (Re) – E (Ga) – F (Ma) – G (Pa) – A (Dha) – B (Ni) – C (Sa). Play each note slowly, sustaining for 2 full counts while maintaining smooth bellows pressure. Listen carefully: each note has a distinct quality. Sa feels settled, Re is curious, Ga is joyful. Sing the names aloud as you press — this trains your ear simultaneously.",
      },
      {
        heading: "The Drone and Its Importance",
        body: "Before playing melodies, open the Sa drone stop. The harmonium will now sustain a continuous Sa beneath your playing. This is the foundation of Indian classical music — every note is measured relative to Sa. Practising with the drone active trains your ear to recognise intervals naturally. This is why harmonium players are valued in classical ensembles: they set and maintain the tonic.",
      },
    ],
    exercises: [
      {
        title: "Bellows Coordination Drill",
        steps: [
          "Open the harmonium and rest both hands on the keyboard without playing.",
          "Begin pumping the bellows with your left hand in a slow, steady rhythm — one stroke every 2 seconds.",
          "After 1 minute of smooth pumping, add one finger: press and hold middle C (Sa) with your right index finger.",
          "Maintain steady airflow for 30 seconds. Notice how the volume stays consistent.",
          "Repeat with each white key from C to C, holding each for 5 counts. Focus purely on bellow consistency.",
        ],
      },
      {
        title: "Sa Re Ga Ma Ascending & Descending",
        steps: [
          "Set a slow metronome at 60 BPM (or clap evenly — 1 count per beat).",
          "Ascending: play C–D–E–F–G–A–B–C, one key per beat, singing the swara name aloud.",
          "Pause for 4 counts. Descending: play C–B–A–G–F–E–D–C singing names.",
          "Increase metronome to 80 BPM once you complete 3 clean rounds at 60.",
          "Log your highest comfortable BPM — aim to reach 120 BPM over the next week.",
        ],
      },
      {
        title: "Finger Independence Warm-Up",
        steps: [
          "Place all five right-hand fingers on C–D–E–F–G (thumb on C).",
          "Press each finger down one at a time without lifting adjacent fingers.",
          "Practise the sequence: 1-2-3-4-5 then 5-4-3-2-1, counting aloud.",
          "Repeat 5 times slowly, then once at medium speed. Your fourth finger will feel weakest — that is normal.",
          "Close with a gentle hand stretch: spread fingers wide, hold 10 seconds, relax.",
        ],
      },
    ],
    relatedInstruments: [
      {
        id: "harmonium",
        name: "Harmonium",
        emoji: "🎹",
        reason: "Primary instrument for this lesson",
      },
      {
        id: "piano",
        name: "Piano",
        emoji: "🎹",
        reason: "Keyboard layout is identical — great for cross-practice",
      },
    ],
    youtubeId: "ePyY-2uDxeU",
  },

  "sargam-basics": {
    sections: [
      {
        heading: "What Is Sargam?",
        body: "Sargam is the Indian equivalent of Western solfège (Do-Re-Mi). The seven swaras — Sa, Re, Ga, Ma, Pa, Dha, Ni — are the building blocks of all Indian music. Unlike Western fixed-do solfège, Sargam is movable: 'Sa' is always your chosen tonic (root), regardless of the actual pitch. This makes it universally applicable across all instruments and voice types.",
      },
      {
        heading: "The Seven Swaras — Names, Abbreviations & Frequencies",
        body: "Each swara has a full name, abbreviation, and relative interval: Shadja (Sa – tonic, 1:1), Rishabh (Re – major 2nd, 9:8), Gandhar (Ga – major 3rd, 5:4), Madhyam (Ma – perfect 4th, 4:3), Pancham (Pa – perfect 5th, 3:2), Dhaivat (Dha – major 6th, 5:3), Nishad (Ni – major 7th, 15:8). When Sa is tuned to 261.63 Hz (C4), Re ≈ 293.66 Hz, Ga ≈ 327.03 Hz, and so on. Pancham (Pa) is considered immovable — it never changes to a flat or sharp form.",
      },
      {
        heading: "Komal and Tivra — Flat & Sharp Variants",
        body: "In addition to the 7 natural (shuddh) swaras, four swaras have a flat (komal) form: Re, Ga, Dha, and Ni. One swara has a sharp (tivra) form: Ma (Tivra Ma, equivalent to F#). This gives 12 pitches in total — exactly the 12 notes of Western equal temperament. In notation, komal swaras are written with a line underneath (in text: 'r', 'g', 'd', 'n') and Tivra Ma with an apostrophe (M'). Mastering these variants unlocks every raga.",
      },
      {
        heading: "Singing vs. Playing Sargam",
        body: "The most powerful way to internalise sargam is to sing and play simultaneously. Your voice creates proprioceptive feedback that your fingers alone cannot. Start with two octaves: the mandra (low) saptak and madhya (middle) saptak. As you ascend, your voice naturally rises; as you descend, it falls. This simultaneous vocal-instrumental practice is called riyaz and is the cornerstone of Indian classical training.",
      },
      {
        heading: "Reading Sargam Notation",
        body: "Indian notation uses swara syllables written in a row with a vertical bar (|) marking the beat (matra). A dot above a swara indicates the upper octave; a dot below indicates the lower octave. Hyphens (-) extend a note across beats. Example: S R G M | P D N S' | is a simple ascending alaap phrase. Learning to read this notation will allow you to study published compositions (bandish) independently.",
      },
    ],
    exercises: [
      {
        title: "Saptak Singing with Tanpura Drone",
        steps: [
          "Open the Tanpura instrument on Helium Dock and set it to your comfortable pitch.",
          "Let the drone play. Listen for 30 seconds until you 'feel' the tonic in your body.",
          "Sing Sa slowly — hold for 4 counts. Notice how it resolves against the drone.",
          "Ascend: Sa – Re – Ga – Ma – Pa – Dha – Ni – Sa', each held for 3 counts.",
          "Descend: Sa' – Ni – Dha – Pa – Ma – Ga – Re – Sa. Repeat 5 times without breaks.",
        ],
      },
      {
        title: "Komal Swara Identification",
        steps: [
          "On a harmonium or piano, play the C major scale (all white keys) — these are the shuddh swaras.",
          "Now play the black key between C and D (Db/C#) — this is Komal Re.",
          "Play Komal Ga (Eb), Komal Dha (Ab), Komal Ni (Bb). Sing each one against a sustained Sa.",
          "Practise a descending pattern: Sa – Komal Ni – Komal Dha – Pa – Ma – Komal Ga – Komal Re – Sa.",
          "This pattern is the aroha–avaroha of Raga Bhairavi — you've already learned your first raga skeleton!",
        ],
      },
      {
        title: "Flash Card Swara Recognition",
        steps: [
          "Write the 12 pitch names (Sa, re, Re, ga, Ga, Ma, M', Pa, dha, Dha, ni, Ni) on separate cards.",
          "Shuffle and pick one at random. Find it on the harmonium and play it.",
          "Sing the name and hold the note for 5 counts, feeling its colour against the Sa drone.",
          "Aim to identify all 12 within 20 seconds per card after 1 week of practice.",
          "Progress check: if you can randomly play any swara within 3 seconds, you're ready for alankar practice.",
        ],
      },
    ],
    relatedInstruments: [
      {
        id: "harmonium",
        name: "Harmonium",
        emoji: "🎹",
        reason: "Ideal for visualising swaras on keys",
      },
      {
        id: "tanpura",
        name: "Tanpura",
        emoji: "🪕",
        reason: "Provides the essential drone for ear training",
      },
    ],
    youtubeId: "ePyY-2uDxeU",
  },

  "alankars-practice": {
    sections: [
      {
        heading: "What Are Alankars?",
        body: "Alankars (also called paltas) are systematic note patterns practised in ascending and descending sequences. The word comes from the Sanskrit 'alankar' meaning ornament or decoration. Practised daily, they build finger dexterity, voice agility, interval recognition, and rhythmic precision simultaneously. Every great Indian classical musician — vocalist or instrumentalist — begins their daily riyaz with alankars.",
      },
      {
        heading: "Structure of an Alankar",
        body: "Each alankar is a short melodic cell (usually 3–6 notes) that is sequenced across the full saptak. For example, Alankar 1: S-R-G | R-G-M | G-M-P | M-P-D | P-D-N | D-N-S' — each group of three starts one swara higher. Once the top is reached, the pattern reverses. This teaches your muscles to navigate intervals in context, not just scales.",
      },
      {
        heading: "Tal and Alankar — Rhythmic Foundations",
        body: "Most alankars are practised in teen taal (16 beats) or ek taal (12 beats), starting on the sam (beat 1). As you advance, try practising the same alankar in different talas to develop rhythmic independence. A common progression: start at a tempo where each note occupies 1 beat, then move to 2 notes per beat, and finally 4 notes per beat (drut laya).",
      },
      {
        heading: "Voice vs. Instrument Alankar",
        body: "Vocal alankars and instrumental alankars differ in execution but share the same melodic patterns. Vocalists focus on vowel clarity, breath support, and micro-intonation. Instrumentalists focus on even key pressure, smooth bellows or bow control, and clean articulation between notes. Practising both — even if you primarily play an instrument — dramatically improves your musical ear.",
      },
    ],
    exercises: [
      {
        title: "The Three-Note Alankar (Beginner)",
        steps: [
          "Start at 60 BPM. Play: S-R-G, R-G-M, G-M-P, M-P-D, P-D-N, D-N-S' ascending.",
          "Then descend: S'-N-D, N-D-P, D-P-M, P-M-G, M-G-R, G-R-S.",
          "Sing the swara names as you play. Each triplet should feel like one smooth gesture, not three separate presses.",
          "Practise for 5 minutes at 60 BPM, then 5 minutes at 80 BPM.",
          "Notice which group of three feels weakest (often M-P-D or P-D-N for beginners) — give that group 2 extra minutes.",
        ],
      },
      {
        title: "Four-Note Alankar with Rhythm",
        steps: [
          "Alankar pattern: S-R-G-M, R-G-M-P, G-M-P-D, M-P-D-N, P-D-N-S'.",
          "Use a metronome at 72 BPM. Each group of 4 notes occupies 1 beat (i.e., play 4 notes per beat).",
          "This is challenging: slow the metronome to 40 BPM initially so each note gets 1 beat, then gradually speed up.",
          "Once the ascending pattern is smooth, add the descent: S'-N-D-P, N-D-P-M, and so on.",
          "Record yourself once a week to track improvement in evenness and speed.",
        ],
      },
      {
        title: "Vakra (Zigzag) Alankar",
        steps: [
          "A vakra pattern skips a swara: S-R-S-G-R-M-G-P-M-D-P-N-D-S'.",
          "This trains interval leaps and prevents mechanical scale-running.",
          "Practise at 60 BPM, singing each swara name. Pay special attention to the 'skip' interval.",
          "Reverse the pattern for the descent.",
          "Incorporate this into your daily 30-minute riyaz session as the final exercise after warm-up scales.",
        ],
      },
    ],
    relatedInstruments: [
      {
        id: "harmonium",
        name: "Harmonium",
        emoji: "🎹",
        reason: "Standard instrument for alankar practice",
      },
      {
        id: "tanpura",
        name: "Tanpura",
        emoji: "🪕",
        reason: "Drone keeps you in tune during long practice",
      },
    ],
    youtubeId: "ePyY-2uDxeU",
  },

  "tabla-intro": {
    sections: [
      {
        heading: "The Two Drums — Bayan and Dayan",
        body: "The tabla is a pair of drums played with the right hand (dayan) and left hand (bayan). The dayan is the smaller, higher-pitched drum, typically made of rosewood or sheesham. The bayan is the larger, bass drum, usually metal (brass or steel). The distinctive black circular paste (shyahi) in the centre of both drums is made from manganese dust and tamarind — it sharpens the overtone series and allows the bayan's famous 'wah' pitch-bending stroke.",
      },
      {
        heading: "Basic Bols — The Language of Tabla",
        body: "Bols are the syllabic names for tabla strokes: Na (ring finger on dayan edge), Ti (index finger on dayan centre), Te (middle finger on dayan edge), Ka / Ke (left palm on bayan), Ge (left middle finger on bayan centre producing pitch bend). Single bols combine into compounds: Tete (Ti-Te), Dhin (Na + Ge combined), Dha (Na + Ge open). Reciting bols aloud while playing is mandatory — it is the oral notation system of tabla.",
      },
      {
        heading: "Sitting Position and Hand Placement",
        body: "Sit cross-legged. The dayan rests on your right thigh, tilted slightly toward you. The bayan rests on your left thigh, bayan rim touching the floor for stability. Right hand: all four fingers are used in rotation. Left hand: the heel of the palm provides the 'Ka' stroke; fingers produce 'Ge'. Keep wrists relaxed and bounce — never lock your joints. Beginners often grip too tight; loose hands produce richer sound.",
      },
      {
        heading: "Teen Taal — Your First Rhythmic Cycle",
        body: "Teen Taal has 16 beats (matras) divided into four vibhags of 4 beats each: Dha Dhin Dhin Dha | Dha Dhin Dhin Dha | Dha Tin Tin Ta | Te Dhin Dhin Dha. The first beat (sam) is emphasised. The 9th beat is called khaali (empty) — played with the right hand alone, no bayan. Learning to feel the sam and khaali is the foundation of all rhythm work. Once internalised, you can follow or lead any Indian classical performance.",
      },
    ],
    exercises: [
      {
        title: "Single Stroke Bols",
        steps: [
          "Rest bayan on your left thigh, dayan on your right. No sound yet — just position.",
          "Practice 'Na': place your right ring finger on the edge of the dayan and lift with a flick. Aim for a clean, dry sound.",
          "Practice 'Ti': press your right index fingertip onto the centre black patch. Should produce a high, clear tone.",
          "Practice 'Ge': middle finger of left hand presses the bayan centre while the heel of your palm presses the rim. Bend wrist to produce pitch slide.",
          "Repeat each bol 20 times alone, then alternate: Na-Ti-Na-Ti at 60 BPM for 2 minutes.",
        ],
      },
      {
        title: "Dha and Dhin — Compound Bols",
        steps: [
          "'Dha' = Na (right ring finger) + Ge (left middle finger) played simultaneously.",
          "'Dhin' = Ti (right index) + Ge (left middle) simultaneously.",
          "Practise Dha alone: 10 repetitions, checking that both hands strike at the exact same moment.",
          "Practise Dhin alone: 10 repetitions.",
          "Now play the first vibhag of Teen Taal: Dha Dhin Dhin Dha. Start at 40 BPM and increase to 80 BPM over two weeks.",
        ],
      },
      {
        title: "Full Teen Taal Recitation",
        steps: [
          "Write out the full Teen Taal: Dha Dhin Dhin Dha | Dha Dhin Dhin Dha | Dha Tin Tin Ta | Te Dhin Dhin Dha.",
          "Recite it aloud clapping on each beat — no instrument yet.",
          "Mark beat 1 (sam) with a louder clap, and beat 9 (khaali) with a wave instead of clap.",
          "Once confident with recitation, add the dayan strokes only (no bayan) for the full 16 beats.",
          "Finally, add the bayan on all Dha and Dhin strokes. Aim for one clean cycle at 60 BPM.",
        ],
      },
    ],
    relatedInstruments: [
      {
        id: "tabla",
        name: "Tabla",
        emoji: "🥁",
        reason: "Direct application instrument for this lesson",
      },
      {
        id: "harmonium",
        name: "Harmonium",
        emoji: "🎹",
        reason: "Harmonium + tabla is the classic ensemble pairing",
      },
    ],
    youtubeId: "ePyY-2uDxeU",
  },

  "raga-bhairavi": {
    sections: [
      {
        heading: "The Emotional World of Bhairavi",
        body: "Raga Bhairavi is one of the most beloved ragas in Indian classical music. It evokes shringara (love), karuna (pathos), and bhakti (devotion). Traditionally performed at the conclusion of a concert — its bittersweet farewell quality makes it impossible to forget. Bhairavi belongs to the Bhairavi thaat and is characterised by five komal (flat) swaras: Re, Ga, Dha, and Ni are all flat. Only Sa, Ma, and Pa remain natural.",
      },
      {
        heading: "Aroha & Avaroha",
        body: "Aroha (ascending): S – r – g – M – P – d – n – S' (all flats). Avaroha (descending): S' – n – d – P – M – g – r – S. Notice the straight scale — Bhairavi has no vakra (crooked) movements in its basic form. This simplicity is deceptive: the real depth comes from meend (glides between notes), gamak (oscillations), and andolan (gentle wavering on specific notes, especially Ga and Dha).",
      },
      {
        heading: "Characteristic Phrases (Pakad)",
        body: "Every raga has signature phrases (pakad) that identify it immediately. Bhairavi's key phrases: (1) g – M – P – M – g – r – S (the quintessential Bhairavi descent), (2) S' – n – d – P — emphasising the flat Dha approaching Pa from above, (3) M – g – r – S with a heavy meend (glide) from Ga down to Sa. These three phrases, when rendered with proper ornaments, make Bhairavi instantly recognisable.",
      },
      {
        heading: "Vilambit and Drut Bandish",
        body: "A traditional Bhairavi performance includes a vilambit (slow) bandish in Teentaal followed by a drut (fast) bandish. A classic vilambit: 'Babul Mora' (associated with Nawab Wajid Ali Shah). For practice, try a simple vilambit composition: Sa Re Ga Ma | Pa Dha Ni Sa' | Sa' Ni Dha Pa | Ma Ga Re Sa — held in slow Teentaal. Once stable, double the speed for the drut rendition.",
      },
      {
        heading: "Ornaments in Bhairavi",
        body: "Three ornaments define authentic Bhairavi expression: (1) Meend — a slow, continuous glide between two notes, especially from Ma to Ga or from Dha to Pa. On harmonium, achieve this by pressing and slightly releasing the key to imply the slide. (2) Andolan — a gentle oscillation on Komal Ga, wavering between Ga and a microtone below it. (3) Gamak — a forceful shake, used sparingly in faster sections. Without these ornaments, Bhairavi sounds like a Western minor scale.",
      },
    ],
    exercises: [
      {
        title: "Bhairavi Aroha–Avaroha with Drone",
        steps: [
          "Set the Tanpura to Sa pitch. Play Komal Re, Ga, Dha, Ni on your harmonium to internalise the scale.",
          "Slowly ascend: S – r – g – M – P – d – n – S', holding each note for 4 counts.",
          "Descend: S' – n – d – P – M – g – r – S, holding each note for 4 counts.",
          "Repeat 5 times. On each repetition, try to add a small meend (glide) from one note to the next.",
          "End on Sa and hold it for 8 counts, feeling the resolution.",
        ],
      },
      {
        title: "Pakad Practice — The Three Signature Phrases",
        steps: [
          "Phrase 1: g – M – P – M – g – r – S. Practise 10 times. Sing and play simultaneously.",
          "Phrase 2: S' – n – d – P. Practise 10 times with a pronounced meend from Dha to Pa.",
          "Phrase 3: M – g – r – S with full meend from G all the way down to Sa.",
          "Now chain them: play Phrase 1, pause 2 beats, Phrase 2, pause 2 beats, Phrase 3.",
          "This short sequence IS a mini alaap — a complete musical statement in Bhairavi.",
        ],
      },
      {
        title: "Simple Vilambit Composition",
        steps: [
          "Set metronome to 40 BPM (each beat = one matra of Teen Taal).",
          "Play and sing: S R G M | P D N S' | S' N D P | M G R S — that is one full cycle (16 matras).",
          "Repeat the cycle 4 times without stopping, keeping the metronome steady.",
          "Add a simple ornament: on the Ga (beat 3), add a brief andolan (slight waver).",
          "Once stable, increase to 60 BPM for the drut version.",
        ],
      },
    ],
    relatedInstruments: [
      {
        id: "harmonium",
        name: "Harmonium",
        emoji: "🎹",
        reason: "Primary instrument for raga rendition",
      },
      {
        id: "tanpura",
        name: "Tanpura",
        emoji: "🪕",
        reason: "Drone is essential for raga practice",
      },
      {
        id: "tabla",
        name: "Tabla",
        emoji: "🥁",
        reason: "Add rhythm to elevate your bandish practice",
      },
    ],
    youtubeId: "ePyY-2uDxeU",
  },

  "piano-chords": {
    sections: [
      {
        heading: "Anatomy of a Triad",
        body: "A triad is built from three notes: the root, the third, and the fifth. In a major triad, the third is 4 semitones above the root and the fifth is 7 semitones above the root (e.g., C–E–G). In a minor triad, the third is only 3 semitones above (e.g., C–Eb–G). These two chord qualities — major (happy, bright) and minor (sad, deep) — are the building blocks of virtually all Western music.",
      },
      {
        heading: "All 12 Major Triads",
        body: "The 12 major triads: C (C-E-G), Db (Db-F-Ab), D (D-F#-A), Eb (Eb-G-Bb), E (E-G#-B), F (F-A-C), F# (F#-A#-C#), G (G-B-D), Ab (Ab-C-Eb), A (A-C#-E), Bb (Bb-D-F), B (B-D#-F#). Memorise the pattern: root + 4 semitones + 3 semitones. Every major chord follows this formula. Practise them in circle-of-fifths order: C – G – D – A – E – B – F# – Db – Ab – Eb – Bb – F.",
      },
      {
        heading: "Inversions — Smooth Voice Leading",
        body: "Instead of always playing root position (root on bottom), use inversions for smoother chord transitions. First inversion: third on the bottom (e.g., E-G-C for C major). Second inversion: fifth on the bottom (G-C-E). Voice leading rule: minimise the distance each finger travels between chords. C major (C-E-G) → F major first inversion (F-A-C) moves only a half step up and a whole step. This is why professional pianists rarely play root position all the time.",
      },
      {
        heading: "Chord Progressions — The I-IV-V-I",
        body: "The most universal chord progression is I–IV–V–I (in C: C major – F major – G major – C major). This progression underlies thousands of songs across genres. Once comfortable, explore I–V–vi–IV (C–G–Am–F), the 'pop progression' behind hundreds of modern hits. And I–vi–IV–V (C–Am–F–G), the classic doo-wop/50s progression. Each of these can be played in all 12 keys once you know your triads.",
      },
    ],
    exercises: [
      {
        title: "Root Position Triads Drill",
        steps: [
          "Starting on C, play each major triad root position with your right hand: C-E-G, hold 4 counts.",
          "Move to G (G-B-D), then D (D-F#-A), continuing clockwise around the circle of fifths.",
          "Repeat the full cycle 3 times slowly. Say the chord name aloud as you play it.",
          "Then do all 12 minor triads: Cm (C-Eb-G), Gm (G-Bb-D), etc.",
          "Daily goal: complete all 12 major + 12 minor triads without errors in under 3 minutes.",
        ],
      },
      {
        title: "Inversions in C Major",
        steps: [
          "Play C major root position (C-E-G) with right hand.",
          "First inversion: move C to the top — play E-G-C. Listen to the difference in feel.",
          "Second inversion: move E to the top — play G-C-E.",
          "Cycle through all three positions on C, then repeat on G, F, Am, Em, Dm.",
          "End with a I–IV–V–I using smooth inversions: C (root) – F (first inv.) – G (second inv.) – C (root).",
        ],
      },
      {
        title: "I–IV–V–I in Every Key",
        steps: [
          "In C: play C–F–G–C in whole notes (4 counts each), both hands together (left plays bass note only).",
          "Move to G: play G–C–D–G.",
          "Continue through all 12 keys in circle of fifths order.",
          "Once confident, try each progression with a simple left-hand accompaniment pattern: bass note + chord (alternating).",
          "Practice 20 minutes daily for 2 weeks to have all 12 keys solid.",
        ],
      },
    ],
    relatedInstruments: [
      {
        id: "piano",
        name: "Piano",
        emoji: "🎹",
        reason: "Primary instrument for this lesson",
      },
      {
        id: "harmonium",
        name: "Harmonium",
        emoji: "🎹",
        reason: "Shared keyboard layout — chord patterns transfer directly",
      },
    ],
    youtubeId: "ePyY-2uDxeU",
  },

  "guitar-fingerpicking": {
    sections: [
      {
        heading: "The Right Hand — Finger Assignments",
        body: "In classical and fingerstyle guitar, each right-hand finger is assigned specific strings. Using the Spanish abbreviations: p (pulgar/thumb) covers strings 4, 5, 6; i (índice/index) covers string 3; m (medio/middle) covers string 2; a (anular/ring) covers string 1. This assignment is not absolute — patterns cross strings — but it is the default home position. Keep your thumb slightly extended and fingers curved, striking through the string rather than plucking upward.",
      },
      {
        heading: "Travis Picking — The Foundation",
        body: "Travis picking (named after Merle Travis) alternates the bass note with the thumb while the fingers play a steady melody or accompaniment above. In its simplest form on a G chord: thumb plays string 6 (beat 1), index plays string 3 (beat 2 off), thumb plays string 4 (beat 2), middle plays string 2 (beat 3 off). The thumb creates a metronome-like bass while the fingers fill in melody notes. This technique is used in country, folk, blues, and contemporary music.",
      },
      {
        heading: "Arpeggios — Notes in Sequence",
        body: "An arpeggio plays chord notes one at a time rather than simultaneously. The classical pattern p-i-m-a (thumb–index–middle–ring) is the most fundamental. On a C chord: thumb plays string 5 (C), index plays string 3 (G), middle plays string 2 (E), ring plays string 1 (G or high C). The pattern can be varied: p-a-m-i (descending) or p-i-m-a-m-i (extended). Arpeggios build right-hand independence and create a flowing, harp-like texture.",
      },
      {
        heading: "Melody-Bass Independence",
        body: "The holy grail of fingerpicking is playing a melody in the treble strings while maintaining an independent bass line in the lower strings simultaneously. This is sometimes called 'two-part playing.' Start with a simple melody note on beat 1 or 3 while the thumb maintains an alternating bass. As you advance, the melody can syncopate against the bass, creating a complex pianistic effect from a single guitar.",
      },
    ],
    exercises: [
      {
        title: "Basic Arpeggio Pattern p-i-m-a",
        steps: [
          "Hold a simple Am chord. Assign: thumb=5, index=3, middle=2, ring=1.",
          "Play: p (string 5) – i (string 3) – m (string 2) – a (string 1). Each note gets 1 beat at 50 BPM.",
          "Repeat without stopping for 2 minutes. Focus on even volume across all 4 fingers.",
          "Switch chord to C while maintaining the same fingerpicking pattern. Don't stop — change the chord on beat 1.",
          "Chord sequence: Am – C – G – E. Play 4 arpeggios per chord.",
        ],
      },
      {
        title: "Travis Picking on G Chord",
        steps: [
          "Hold G chord. Thumb alternates between strings 6 and 4 (G and D bass notes).",
          "Pattern: p(6) – m(2) – p(4) – i(3). This is 4 notes per bar at 60 BPM.",
          "Practise thumb only first for 1 minute to lock in the alternating bass.",
          "Add the finger pattern one note at a time. Start with just adding m (string 2) on beat 2.",
          "Full pattern for 5 minutes. Mute strings 1 and 5 with your ring finger and pinky if they ring accidentally.",
        ],
      },
      {
        title: "Simple Melody over Bass",
        steps: [
          "In the key of G, play a steady alternating bass: strings 6-4-6-4 with the thumb.",
          "While the thumb repeats, add a simple melody: hold your ring finger on fret 3 string 1 (G), then open string 1 (E), then fret 1 string 1 (F).",
          "The melody notes G-E-F should fall on the off-beats between the thumb's bass notes.",
          "This creates a G–Em–F mini-composition using only your right-hand independence.",
          "Record yourself and listen: if the bass and melody sound like two separate voices, you've achieved it.",
        ],
      },
    ],
    relatedInstruments: [
      {
        id: "guitar",
        name: "Guitar",
        emoji: "🎸",
        reason: "Direct application instrument",
      },
    ],
    youtubeId: "ePyY-2uDxeU",
  },

  "raga-yaman": {
    sections: [
      {
        heading: "Introduction to Raga Yaman",
        body: "Raga Yaman (also called Kalyan) is considered the 'parent raga' of the Kalyan thaat — one of the 10 parent scales in Hindustani music. Its defining feature is Tivra Ma (sharp Ma, equivalent to F#), making it the only Hindustani major-mode raga with a raised fourth. Yaman is prescribed for evening performance (6pm–9pm) and is associated with the rasas of shringara (romance) and peace. It is the first raga taught in most North Indian classical training.",
      },
      {
        heading: "Aroha, Avaroha, and Jati",
        body: "Aroha: N – R – G – M' – D – N – S' (notice that it skips Sa at the start — it begins on Ni). Avaroha: S' – N – D – P – M' – G – R – S. Yaman is a sampurna raga (all 7 notes present in both directions). The use of Ni as the starting note of the ascent is a signature ornament. In notation with Tivra Ma marked: S R G M' P D N S'.",
      },
      {
        heading: "Vilambit Bandish — Slow Composition",
        body: "A classic vilambit composition in Yaman: 'Eri Aali Piya Bin' (Teentaal, 40–50 BPM). The sthayi (first section) explores the lower and middle octave. The antara (second section) reaches to the upper Sa and beyond. In your practice, play the first sthayi line slowly: N r G M' | P D N S' | — feel how Tivra Ma creates a sense of yearning, unlike Shuddh Ma's stability.",
      },
      {
        heading: "Drut and Taan Patterns",
        body: "Drut (fast) Yaman is where the raga comes alive with taans — rapid cascading passages. Common taan types: sapaat (straight scale run), koot (pattern-based), gamak (forceful shakes). A basic Yaman taan: S-R-G-M' P-D-N-S' | S'-N-D-P M'-G-R-S. At full drut speed (240+ BPM), these passages create a brilliant, sparkling quality unique to Yaman's scale.",
      },
      {
        heading: "Yaman Kalyan vs. Pure Yaman",
        body: "Yaman Kalyan uses both Shuddh Ma and Tivra Ma in descent — a compound raga. Pure Yaman uses only Tivra Ma exclusively. Many musicians use the name 'Yaman' for Yaman Kalyan. When in doubt, perform with Tivra Ma exclusively for simplicity. The key diagnostic: if you hear F# in a raga, you are almost certainly listening to some form of Yaman.",
      },
    ],
    exercises: [
      {
        title: "Yaman Scale with Tivra Ma",
        steps: [
          "On your harmonium or piano, identify F# (black key between F and G) — this is Tivra Ma in the key of C.",
          "Play the Yaman scale ascending: C – D – E – F# – G – A – B – C'.",
          "Play descending: C' – B – A – G – F# – E – D – C.",
          "Now try the traditional aroha starting on Ni: B – D – E – F# – A – B – C'. This is the Yaman aroha.",
          "Sing each swara by its Sargam name: Ni – Re – Ga – M' – Dha – Ni – Sa'. Repeat 5 times.",
        ],
      },
      {
        title: "Pakad of Yaman",
        steps: [
          "Yaman's signature phrase: N-R-G-M'-D-N-S' (ascending gamak).",
          "Play it slowly 10 times, emphasising the jump from Ni to Re and the Tivra Ma colour.",
          "Second phrase: S'-N-D-P (descending, emphasing how Pa is approached from above in Yaman).",
          "Third phrase: G-M'-P (the Tivra Ma 'pull' upward to Pa).",
          "Chain all three phrases into a 3-bar alaap statement and loop it 5 times.",
        ],
      },
      {
        title: "Vilambit Teentaal Practice",
        steps: [
          "Set metronome to 40 BPM. Each beat = 1 matra.",
          "Play Sthayi: N R G M' | P D N S' | S' N D P | M' G R S — 16 matras, one full cycle.",
          "Repeat the sthayi 4 times without stopping.",
          "Now add the antara (upper octave section): S' R' G' M'' | D' N' S'' (reaching super-high Sa).",
          "Alternate: 2 cycles of sthayi, 1 cycle of antara. This is the basic structure of a Yaman bandish.",
        ],
      },
    ],
    relatedInstruments: [
      {
        id: "harmonium",
        name: "Harmonium",
        emoji: "🎹",
        reason: "Primary instrument for Hindustani ragas",
      },
      {
        id: "tanpura",
        name: "Tanpura",
        emoji: "🪕",
        reason: "Essential drone for raga practice",
      },
      {
        id: "tabla",
        name: "Tabla",
        emoji: "🥁",
        reason: "Practice Teentaal accompaniment",
      },
    ],
    youtubeId: "ePyY-2uDxeU",
  },

  "improvisation-intro": {
    sections: [
      {
        heading: "The Structure of Indian Classical Improvisation",
        body: "Indian classical improvisation is not random — it follows a deeply codified architecture. A full performance has four movements: (1) Alaap — unmetered, slow exploration of the raga's emotional landscape. (2) Jod — adds a steady pulse without a rhythmic cycle. (3) Jhala — rapid, driving improvisation with rhythmic intensity. (4) Gat/Bandish — a composed piece in a specific tala, around which variations (taans) are improvised. Understanding this structure transforms listening from passive to active.",
      },
      {
        heading: "Alaap — Painting with Sound",
        body: "Alaap (also spelled alap) is a slow, meditative exploration of a raga. There is no beat — time is measured by breath. You introduce notes gradually: start with Sa and Pa (the immovable pillars), then carefully introduce Re, Ga, and Ma. Each note is 'presented' with its characteristic ornaments before moving on. A rule of thumb: spend at least 2 minutes on each octave section. Alaap can last from 5 to 45 minutes in concert.",
      },
      {
        heading: "Developing a Musical Idea — Vistar",
        body: "Vistar means elaboration or development. Once you've introduced a note or phrase, develop it: repeat it at different speeds, ornament it differently, approach it from different directions, contrast it with the note a fourth above or below. Think of it as a conversation — statement, response, elaboration, resolution. A common mistake for beginners is moving on too quickly before fully developing an idea.",
      },
      {
        heading: "Taan — The Art of Fast Passages",
        body: "Taans are rapid melodic passages that showcase technical mastery. They are not mere scale runs — each taan must feel grammatically correct within the raga (no wrong notes, no anti-characteristic phrases). Types: sapaat (straight), koot (pattern-based), vakra (with jumps), gamak (with heavy shakes). Start practising taans at vilambit speed, then double tempo, then double again. Accuracy at slow speed becomes fluency at fast speed.",
      },
    ],
    exercises: [
      {
        title: "One-Minute Alaap Exercise",
        steps: [
          "Choose a raga you know (Bhairavi or Yaman work well). Open the Tanpura drone.",
          "For 1 minute, play only Sa and Pa. Explore them with ornaments, dynamics, silences. No other notes.",
          "For the next minute, add Re and Ni (or the raga's equivalent). Still, only these 4 notes.",
          "For the final minute, play a complete mini-alaap using all the raga's notes, starting low and ending on high Sa.",
          "Record it. Listen back and count how many distinct musical ideas you expressed.",
        ],
      },
      {
        title: "Vistar — Developing a Single Phrase",
        steps: [
          "Choose one 3-note phrase from your raga (e.g., G-M-P in Yaman).",
          "Play it as-is 3 times.",
          "Ornament it: add a turn before the G (R-G), then a meend on the M.",
          "Change the rhythm: play it in double time, then triple time.",
          "Approach M from above: P-M-G, then P-M-G-R-S. You've now created 5 variations of one phrase.",
        ],
      },
      {
        title: "Basic Sapaat Taan Pattern",
        steps: [
          "In your raga, play a straight ascending scale from Sa to Sa' at 60 BPM (one note per beat).",
          "Repeat at 80 BPM, then 100, then 120, then 144 BPM.",
          "Now play 2 notes per beat at 60 BPM (same speed, double density).",
          "Connect ascending with descending without pause: one full sapaat taan cycle.",
          "Aim: 4 notes per beat at 100 BPM = performance-level taan speed. Work toward this over 3–6 months.",
        ],
      },
    ],
    relatedInstruments: [
      {
        id: "harmonium",
        name: "Harmonium",
        emoji: "🎹",
        reason: "Classic vehicle for improvisation in Hindustani music",
      },
      {
        id: "tanpura",
        name: "Tanpura",
        emoji: "🪕",
        reason: "Essential reference drone during improvisation",
      },
    ],
    youtubeId: "ePyY-2uDxeU",
  },

  "synth-sound-design": {
    sections: [
      {
        heading: "Oscillators — The Source of Sound",
        body: "An oscillator generates a repeating waveform at a specific frequency. The four basic waveforms: Sine (pure tone, no harmonics — very clean), Square (rich, hollow, emphasises odd harmonics), Sawtooth (bright, buzzy — the most harmonically rich, great for leads and pads), Triangle (similar to sine but with some odd harmonics — warm, flute-like). Most synthesisers let you blend or switch between these. The waveform you choose is the sonic DNA of your patch.",
      },
      {
        heading: "Filters — Sculpting the Spectrum",
        body: "A filter removes frequency content from the oscillator output. The low-pass filter (LPF) is the most common — it lets low frequencies through and cuts highs above the cutoff frequency. Cutoff controls brightness; resonance (Q) emphasises frequencies at the cutoff point. Classic Moog ladder filter effect: open the cutoff slowly while resonance is at 50% — you'll hear the classic 'synth sweep.' High-pass, band-pass, and notch filters provide further sculpting.",
      },
      {
        heading: "Envelopes — Shape Over Time",
        body: "The ADSR envelope controls how a parameter changes over the duration of a note: Attack (time to reach peak from note-on), Decay (time to fall from peak to sustain level), Sustain (level held while note is held), Release (time to fade after note-off). For a pluck sound: fast attack (0ms), medium decay (200ms), low sustain (0%), medium release (100ms). For a pad: slow attack (500ms), zero decay, full sustain, long release (2s). The envelope is applied to amplitude (volume) and optionally to filter cutoff.",
      },
      {
        heading: "LFO — Modulation and Movement",
        body: "An LFO (Low Frequency Oscillator) oscillates below audible range (0.1–20 Hz) and is used to modulate other parameters — creating movement and animation. LFO → pitch = vibrato. LFO → amplitude = tremolo. LFO → filter cutoff = rhythmic filter sweep. LFO → oscillator pitch at audio rate = FM synthesis. Sync the LFO rate to your tempo for rhythmically locked effects. LFOs transform static patches into living, breathing sounds.",
      },
      {
        heading: "Building Your First Three Patches",
        body: "Patch 1 — Lead Synth: Sawtooth oscillator, LPF at 60% cutoff, resonance 40%, ADSR: 10ms/100ms/80%/200ms. Patch 2 — Pad: Two detuned sawtooths (one +7 cents, one −7 cents), LPF at 40% cutoff, LFO (sine) → cutoff at 0.5 Hz, ADSR: 600ms/0/100%/1.5s. Patch 3 — Bass: Square wave, LPF at 30% cutoff, resonance 60%, ADSR: 5ms/300ms/20%/50ms, octave down. These three patches cover leads, backgrounds, and bass in any genre.",
      },
    ],
    exercises: [
      {
        title: "ADSR Exploration",
        steps: [
          "Open the Synth instrument on Helium Dock. Set oscillator to Sawtooth.",
          "Set ADSR to: A=0ms, D=0ms, S=100%, R=0ms. Play a note — this is a pure, instant, sustained tone.",
          "Increase Release to 1000ms. Play staccato notes — hear the tail continue after releasing the key.",
          "Increase Attack to 500ms. Play a note and hold it — the sound swells in slowly.",
          "Set Decay to 300ms, Sustain to 40%. Now you have a classic plucked synth envelope. Try playing a melody.",
        ],
      },
      {
        title: "Filter Sweep Programming",
        steps: [
          "Set oscillator to Sawtooth, full volume. Set filter to LPF, cutoff 10% (very dark/muffled), resonance 50%.",
          "Play a sustained chord. Slowly increase cutoff from 10% to 100% — hear the brightness open up.",
          "Set filter envelope: filter attack 0ms, filter decay 400ms, filter sustain 20%, filter release 200ms.",
          "Apply envelope to filter cutoff (modulation depth 80%). Now play a note — the filter sweeps automatically.",
          "Adjust the filter envelope times to create different timbral shapes: slow attack for pads, fast for percussive hits.",
        ],
      },
      {
        title: "Create a Pad Using Detuned Oscillators",
        steps: [
          "Add a second oscillator (or detune the pitch on oscillator 2 if available).",
          "Set oscillator 1 pitch to +7 cents, oscillator 2 to −7 cents. Both sawtooth waveforms.",
          "The slight detuning creates a beating effect that gives pads their warm, chorus-like quality.",
          "Apply slow attack (700ms) and long release (2s) to the amplitude envelope.",
          "Add LFO (sine wave, 0.3 Hz) modulating filter cutoff by 20%. Play a chord and hold — it breathes gently.",
        ],
      },
    ],
    relatedInstruments: [
      {
        id: "synth",
        name: "Synth",
        emoji: "🎷",
        reason: "Direct application — all concepts apply here",
      },
      {
        id: "piano",
        name: "Piano",
        emoji: "🎹",
        reason:
          "Piano is a useful melodic reference while designing synth patches",
      },
    ],
    youtubeId: "ePyY-2uDxeU",
  },
};

const DEFAULT_CONTENT: LessonContent = {
  sections: [
    {
      heading: "Getting Started",
      body: "Welcome to this lesson. Ensure you are in a quiet environment with your instrument ready. Good posture and a focused mindset are the two most important factors in productive practice.",
    },
    {
      heading: "Core Concepts",
      body: "This lesson covers fundamental techniques that build your musical foundation. Take each concept slowly — understanding deeply at slow speed is more valuable than rushing through at high speed.",
    },
    {
      heading: "Practice Tips",
      body: "Focus on accuracy before speed. Record short 2-minute clips of your practice regularly — your ear will catch mistakes that your fingers won't feel. Consistent 20-minute daily sessions beat irregular 2-hour marathons.",
    },
  ],
  exercises: [
    {
      title: "Focused Repetition",
      steps: [
        "Identify the most challenging part of today's lesson material.",
        "Isolate just that section — 2 to 4 bars or a single phrase.",
        "Practise it at 50% of performance speed until it is perfectly clean.",
        "Gradually increase tempo by 5 BPM increments.",
        "Re-integrate the section into the larger piece only after it is solid in isolation.",
      ],
    },
    {
      title: "Mindful Listening",
      steps: [
        "Find a recording of a master performing today's concept (YouTube or streaming).",
        "Listen once without playing. Notice phrasing, dynamics, and overall feel.",
        "Listen again, following along on your instrument (not playing — just tracking the notes visually).",
        "Identify one specific technique you want to emulate.",
        "Practise imitating just that one element for 10 minutes.",
      ],
    },
  ],
  relatedInstruments: [
    {
      id: "harmonium",
      name: "Harmonium",
      emoji: "🎹",
      reason: "Great all-purpose practice instrument",
    },
  ],
};

// ─── Level styles ─────────────────────────────────────────────────────────────

const LEVEL_STYLES: Record<string, string> = {
  Beginner: "bg-chart-4/15 text-chart-4 border-chart-4/25",
  Intermediate: "bg-accent/15 text-accent border-accent/25",
  Advanced: "bg-primary/15 text-primary border-primary/25",
};

// ─── Component ────────────────────────────────────────────────────────────────

export function LessonDetailPage() {
  const { slug } = useParams({ from: "/lessons/$slug" });
  const lesson = LESSONS.find((l) => l.slug === slug);
  const lessonIndex = LESSONS.findIndex((l) => l.slug === slug);
  const prevLesson = lessonIndex > 0 ? LESSONS[lessonIndex - 1] : null;
  const nextLesson =
    lessonIndex < LESSONS.length - 1 ? LESSONS[lessonIndex + 1] : null;

  const { data: progressList, isLoading: progressLoading } =
    useGetLessonProgress();
  const markComplete = useMarkLessonComplete();

  const isCompleted =
    progressList?.some((p) => p.lessonId === lesson?.id) ?? false;

  useEffect(() => {
    if (lesson) {
      document.title = `${lesson.title} | Music Lessons | Helium Dock`;
    }
  }, [lesson]);

  // Inject JSON-LD schema via DOM to avoid dangerouslySetInnerHTML lint rule
  useEffect(() => {
    if (!lesson) return;
    const schemaData = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Course",
          name: lesson.title,
          description: lesson.description,
          provider: {
            "@type": "Organization",
            name: "Helium Dock",
            url: "https://www.heliumdock.com",
          },
          educationalLevel: lesson.level,
          timeRequired: lesson.duration ?? "PT30M",
          url: `https://www.heliumdock.com/lessons/${lesson.slug}`,
        },
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Home",
              item: "https://www.heliumdock.com",
            },
            {
              "@type": "ListItem",
              position: 2,
              name: "Lessons",
              item: "https://www.heliumdock.com/lessons",
            },
            {
              "@type": "ListItem",
              position: 3,
              name: lesson.title,
              item: `https://www.heliumdock.com/lessons/${lesson.slug}`,
            },
          ],
        },
      ],
    };
    const el = document.createElement("script");
    el.type = "application/ld+json";
    el.textContent = JSON.stringify(schemaData);
    el.id = `schema-lesson-${lesson.slug}`;
    document.head.appendChild(el);
    return () => {
      document.head.removeChild(el);
    };
  }, [lesson]);

  if (!lesson) {
    return (
      <Layout>
        <div
          className="container mx-auto px-4 py-20 text-center space-y-4"
          data-ocid="lesson.not_found"
        >
          <p className="text-5xl">📚</p>
          <h1 className="font-display font-bold text-2xl text-foreground">
            Lesson not found
          </h1>
          <p className="text-muted-foreground">
            The lesson you're looking for doesn't exist or has been moved.
          </p>
          <Link to="/lessons" className="text-primary hover:underline">
            ← Back to curriculum
          </Link>
        </div>
      </Layout>
    );
  }

  const content = LESSON_CONTENT[lesson.slug] ?? DEFAULT_CONTENT;

  const handleMarkComplete = () => {
    markComplete.mutate(lesson.id, {
      onSuccess: () => toast.success("Lesson marked as complete! 🎉"),
      onError: () => toast.error("Could not save progress. Please try again."),
    });
  };

  return (
    <Layout>
      {/* ── Hero Header ───────────────────────────────────────────────────────── */}
      <section className="bg-card border-b border-border">
        <div className="container mx-auto px-4 py-10 max-w-4xl">
          <Link
            to="/lessons"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors-fast mb-6"
            data-ocid="lesson.back.link"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Lessons
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="space-y-4"
          >
            <div
              className="flex flex-wrap gap-2 items-center"
              data-ocid="lesson.meta.badges"
            >
              <Badge variant="outline" className={LEVEL_STYLES[lesson.level]}>
                <BarChart2 className="w-3 h-3 mr-1" />
                {lesson.level}
              </Badge>
              {lesson.instrument && (
                <Badge variant="outline" className="text-muted-foreground">
                  <Music className="w-3 h-3 mr-1" />
                  {lesson.instrument.charAt(0).toUpperCase() +
                    lesson.instrument.slice(1)}
                </Badge>
              )}
              {lesson.duration && (
                <Badge variant="outline" className="text-muted-foreground">
                  <Clock className="w-3 h-3 mr-1" />
                  {lesson.duration}
                </Badge>
              )}
              {isCompleted && (
                <Badge
                  className="bg-chart-4/15 text-chart-4 border-chart-4/25 border"
                  variant="outline"
                >
                  <CheckCircle2 className="w-3 h-3 mr-1" />
                  Completed
                </Badge>
              )}
            </div>

            <h1 className="font-display font-bold text-3xl sm:text-4xl text-foreground leading-tight">
              {lesson.title}
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl">
              {lesson.description}
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── Main Content ──────────────────────────────────────────────────────── */}
      <div className="container mx-auto px-4 py-10 max-w-4xl space-y-12">
        {/* Content Sections */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          data-ocid="lesson.content.section"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-8 rounded-lg gradient-primary-bg flex items-center justify-center shrink-0">
              <BookOpen className="w-4 h-4 text-primary-foreground" />
            </div>
            <h2 className="font-display font-bold text-2xl text-foreground">
              Lesson Content
            </h2>
          </div>
          <div className="space-y-8">
            {content.sections.map((section, i) => (
              <motion.div
                key={section.heading}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: i * 0.08 }}
                className="space-y-3"
              >
                <h3 className="font-display font-semibold text-lg text-foreground flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-primary/10 text-primary text-xs flex items-center justify-center font-bold shrink-0">
                    {i + 1}
                  </span>
                  {section.heading}
                </h3>
                <p className="text-muted-foreground leading-relaxed pl-8">
                  {section.body}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        <Separator />

        {/* Practice Exercises */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          data-ocid="lesson.exercises.section"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-8 rounded-lg gradient-accent-bg flex items-center justify-center shrink-0">
              <Star className="w-4 h-4 text-accent-foreground" />
            </div>
            <h2 className="font-display font-bold text-2xl text-foreground">
              Practice Exercises
            </h2>
          </div>
          <div className="grid gap-6">
            {content.exercises.map((exercise, ei) => (
              <motion.div
                key={exercise.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: ei * 0.1 }}
                className="bg-muted/40 rounded-xl p-6 border border-border"
                data-ocid={`lesson.exercise.item.${ei + 1}`}
              >
                <h3 className="font-display font-semibold text-base text-foreground mb-4 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-md gradient-accent-bg text-accent-foreground text-xs flex items-center justify-center font-bold shrink-0">
                    {ei + 1}
                  </span>
                  {exercise.title}
                </h3>
                <ol className="space-y-2.5">
                  {exercise.steps.map((step, si) => (
                    <li
                      key={`${exercise.title}-step-${si + 1}`}
                      className="flex gap-3 text-sm text-muted-foreground"
                    >
                      <span className="w-5 h-5 rounded-full bg-background border border-border text-foreground text-xs flex items-center justify-center shrink-0 mt-0.5 font-semibold">
                        {si + 1}
                      </span>
                      <p className="leading-relaxed">{step}</p>
                    </li>
                  ))}
                </ol>
              </motion.div>
            ))}
          </div>
        </motion.section>

        <Separator />

        {/* Video Tutorial */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          data-ocid="lesson.video.section"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-8 rounded-lg bg-chart-3/15 border border-chart-3/25 flex items-center justify-center shrink-0">
              <PlayCircle className="w-4 h-4 text-chart-3" />
            </div>
            <h2 className="font-display font-bold text-2xl text-foreground">
              Watch the Tutorial
            </h2>
          </div>
          <div className="rounded-xl overflow-hidden border border-border aspect-video bg-muted">
            {content.youtubeId ? (
              <iframe
                src={`https://www.youtube.com/embed/${content.youtubeId}?rel=0`}
                title={`${lesson.title} Tutorial`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
                loading="lazy"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center gap-3 text-muted-foreground">
                <PlayCircle className="w-12 h-12 opacity-30" />
                <p className="text-sm font-medium">
                  Video tutorial coming soon
                </p>
              </div>
            )}
          </div>
          <p className="text-xs text-muted-foreground mt-2">
            Video demonstrates the core techniques covered in this lesson.
          </p>
        </motion.section>

        <Separator />

        {/* Related Instruments */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          data-ocid="lesson.instruments.section"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-8 rounded-lg bg-chart-5/15 border border-chart-5/25 flex items-center justify-center shrink-0">
              <Music className="w-4 h-4 text-chart-5" />
            </div>
            <h2 className="font-display font-bold text-2xl text-foreground">
              Practice On These Instruments
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {content.relatedInstruments.map((inst, ii) => (
              <motion.div
                key={inst.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: ii * 0.07 }}
                data-ocid={`lesson.instrument.item.${ii + 1}`}
              >
                <Link
                  to="/instruments/$id"
                  params={{ id: inst.id }}
                  className="group block bg-card border border-border rounded-xl p-4 hover:border-primary/40 hover:shadow-md transition-smooth"
                  data-ocid={`lesson.instrument.link.${ii + 1}`}
                >
                  <div className="flex items-start gap-3">
                    <span
                      className="text-2xl"
                      role="img"
                      aria-label={inst.name}
                    >
                      {inst.emoji}
                    </span>
                    <div className="min-w-0">
                      <p className="font-display font-semibold text-sm text-foreground group-hover:text-primary transition-colors-fast">
                        {inst.name}
                      </p>
                      <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">
                        {inst.reason}
                      </p>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </motion.section>

        <Separator />

        {/* Mark as Complete */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-muted/40 rounded-xl p-6 border border-border text-center space-y-4"
          data-ocid="lesson.complete.section"
        >
          <div className="space-y-1">
            <h3 className="font-display font-bold text-xl text-foreground">
              {isCompleted ? "Lesson Completed! 🎉" : "Finished this lesson?"}
            </h3>
            <p className="text-sm text-muted-foreground">
              {isCompleted
                ? "Great work! Continue to the next lesson or review your progress."
                : "Mark this lesson as complete to track your progress through the curriculum."}
            </p>
          </div>
          {progressLoading ? (
            <Skeleton
              className="h-10 w-40 mx-auto"
              data-ocid="lesson.complete.loading_state"
            />
          ) : isCompleted ? (
            <div className="flex items-center justify-center gap-2 text-chart-4 font-semibold text-sm">
              <CheckCircle2 className="w-5 h-5" />
              Marked as Complete
            </div>
          ) : (
            <Button
              onClick={handleMarkComplete}
              disabled={markComplete.isPending}
              className="gradient-primary-bg text-primary-foreground hover:opacity-90 px-8"
              data-ocid="lesson.complete.submit_button"
            >
              {markComplete.isPending ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                  Saving…
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4" />
                  Mark as Complete
                </span>
              )}
            </Button>
          )}
        </motion.section>

        {/* Prev / Next Navigation */}
        <nav
          className="grid sm:grid-cols-2 gap-4"
          aria-label="Lesson navigation"
          data-ocid="lesson.navigation"
        >
          {prevLesson ? (
            <Link
              to="/lessons/$slug"
              params={{ slug: prevLesson.slug }}
              className="group flex items-start gap-3 bg-card border border-border rounded-xl p-4 hover:border-primary/40 hover:shadow-md transition-smooth"
              data-ocid="lesson.prev.link"
            >
              <ArrowLeft className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors-fast mt-0.5 shrink-0" />
              <div className="min-w-0">
                <p className="text-xs text-muted-foreground mb-0.5">
                  Previous Lesson
                </p>
                <p className="font-display font-semibold text-sm text-foreground group-hover:text-primary transition-colors-fast truncate">
                  {prevLesson.title}
                </p>
              </div>
            </Link>
          ) : (
            <div />
          )}

          {nextLesson ? (
            <Link
              to="/lessons/$slug"
              params={{ slug: nextLesson.slug }}
              className="group flex items-start gap-3 bg-card border border-border rounded-xl p-4 hover:border-primary/40 hover:shadow-md transition-smooth sm:flex-row-reverse sm:text-right"
              data-ocid="lesson.next.link"
            >
              <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors-fast mt-0.5 shrink-0" />
              <div className="min-w-0">
                <p className="text-xs text-muted-foreground mb-0.5">
                  Next Lesson
                </p>
                <p className="font-display font-semibold text-sm text-foreground group-hover:text-primary transition-colors-fast truncate">
                  {nextLesson.title}
                </p>
              </div>
            </Link>
          ) : (
            <div />
          )}
        </nav>
      </div>
    </Layout>
  );
}
