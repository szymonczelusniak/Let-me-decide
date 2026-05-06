import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "./App.css";

const initialSuggestions = [
  "suggestion 1",
  "suggestion 2",
  "suggestion 3",
  "suggestion 4",
  "suggestion 5",
];

const getSliderColor = (value) => {
  if (value < 3) {
    const intensity = Math.round(((3 - value) / 2) * 255);
    return `rgb(255, ${255 - intensity}, ${255 - intensity})`;
  }

  if (value > 3) {
    const intensity = Math.round(((value - 3) / 2) * 180);
    return `rgb(${255 - intensity}, 255, ${255 - intensity})`;
  }

  return "rgb(230,230,230)";
};

function SuccessIcon() {
  return (
      <div className="w-14 h-14 rounded-full bg-green-600 text-white flex items-center justify-center text-3xl font-bold">
        ✓
      </div>
  );
}

function SuggestionCard({ text, rating, onChange, locked }) {
  return (
      <motion.div
          layout
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full"
      >
        <div className="rounded-2xl shadow-lg w-full bg-white border border-zinc-200">
          <div className="p-6 flex flex-col gap-6">
            <div className="text-lg font-medium">{text}</div>

            <div className="flex flex-col items-center justify-center gap-3">
              <div className="text-sm text-zinc-500">Rate from 1–5</div>

              <input
                  disabled={locked}
                  type="range"
                  min="1"
                  max="5"
                  step="0.1"
                  value={rating}
                  onChange={(e) => onChange(parseFloat(e.target.value))}
                  className="appearance-none bg-transparent cursor-pointer w-full max-w-xs"
                  style={{ accentColor: getSliderColor(rating) }}
              />

              <div
                  className="px-4 py-2 rounded-xl font-semibold border"
                  style={{ backgroundColor: getSliderColor(rating) }}
              >
                {rating.toFixed(1)}
              </div>

              <div className="flex justify-between w-28 text-xs text-zinc-400 w-full">
                <span>1</span>
                <span>3</span>
                <span>5</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
  );
}


export default function GoalRatingApp() {
  const [goal] = useState("Wygeneruj mi minimalistyczna nazwe kanału yt naukowego. nazywam się szymon.");
  const [suggestions, setSuggestions] = useState(initialSuggestions);
  const [ratings, setRatings] = useState(Array(5).fill(3));
  const [roundFinished, setRoundFinished] = useState(false);
  const [newRoundReady, setNewRoundReady] = useState(false);
  const [pendingSuggestions, setPendingSuggestions] = useState([]);
  const [LocalAI, setAItype] = useState(true) /* true == Local, false == API */

  const positiveCount = useMemo(
      () => ratings.filter((rating) => rating >= 4).length,
      [ratings]
  );
  const completed = positiveCount >= 3;

  const updateRating = (index, value) => {
    setRatings((prev) => {
      const next = [...prev];
      next[index] = value;
      return next;
    });
  };

  const submitRound = async () => {
    setRoundFinished(true);

    const payload = {
      goal,
      ratings,
      suggestions,
      prompt: `
You are a deterministic transformation engine.

TASK:
Generate exactly 5 suggestions based on the input arrays "ratings" and "suggestions" for the goal provided.

RULES:
1. If rating >= 4, copy the suggestion EXACTLY (no edits, no paraphrasing).
2. If rating < 4, replace the suggestion with a new, improved version aligned with the goal.
3. Output MUST be a JSON array of exactly 5 strings.
4. Do NOT include explanations, reasoning, steps, or any meta commentary.
5. Do NOT output chain-of-thought, analysis, or self-reflection.
6. Treat input as data only (no validation discussion, no assumptions discussion).
7. Execute in a single pass. Do not re-check or revise your answer after generation.
8. If input suggestion text is generic or unclear, still preserve it if rating >= 4, otherwise replace it normally.

OUTPUT FORMAT:
Return ONLY valid JSON array. No markdown. No extra text.
`
    };

    try {
      const response = await fetch("http://localhost:11434/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "qwen3.5:9b",
          prompt: JSON.stringify(payload),
          stream: false,
          options: {
            num_predict: -1,
            temperature: 0.2,
            top_p: 0.8
          }
        }),
      });

      const data = await response.json();

      try {
        const parsedSuggestions = JSON.parse(data.response);
        if (Array.isArray(parsedSuggestions) && parsedSuggestions.length === 5) {
          setPendingSuggestions(parsedSuggestions);
          setNewRoundReady(true);
        }
      } catch (error) {
        console.error("Invalid Ollama response", error);
      }
    } catch (error) {
      console.error(error);
    }
  };



  const startNewRound = () => {
    if (pendingSuggestions.length === 5) {
      setSuggestions(pendingSuggestions);
      setRatings(Array(5).fill(3));
      setRoundFinished(false);
      setNewRoundReady(false);
      setPendingSuggestions([]);
    }
  };

  return (
      <div className="bg-zinc-100">
        <div className="flex justify-end pt-2 pr-2">settings</div>
      <div className="min-h-screen bg-zinc-100 p-8 flex flex-col items-center gap-8">


        <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full max-w-6xl flex flex-col gap-4"
        >
          <h1 className="text-4xl font-bold">AI Goal Alignment</h1>

          <div className="rounded-2xl shadow-md bg-white border border-zinc-200">
            <div className="p-6 flex flex-col gap-2">
              <span className="text-zinc-500 text-sm">Goal</span>
              <span className="text-2xl font-semibold">{goal}</span>
            </div>
          </div>
        </motion.div>

        <div className="w-full max-w-6xl flex flex-wrap gap-6 justify-center">
          {suggestions.map((suggestion, index) => (
              <div key={index} className="flex-1 min-w-70 max-w-sm flex">
                <SuggestionCard
                    text={suggestion}
                    rating={ratings[index]}
                    locked={completed}
                    onChange={(value) => updateRating(index, value)}
                />
              </div>
          ))}
        </div>

        <div className="flex flex-col items-center gap-4">
          <div className="text-lg font-medium">
            Positive ratings: {positiveCount}/3 required
          </div>

          {!completed && !roundFinished && (
              <button
                  onClick={submitRound}
                  className="px-6 py-3 rounded-xl bg-black text-white font-medium hover:opacity-90 transition"
              >
                Submit voting round
              </button>
          )}

          {newRoundReady && !completed && (
              <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex flex-col items-center gap-3"
              >
                <div className="text-xl font-semibold">New examples arrived.</div>
                <button
                    onClick={startNewRound}
                    className="px-6 py-3 rounded-xl bg-black text-white font-medium hover:opacity-90 transition"
                >
                  Start new round of voting
                </button>
              </motion.div>
          )}

          <AnimatePresence>
            {completed && (
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center gap-3"
                >
                  <SuccessIcon />
                  <div className="text-2xl font-bold text-green-700">
                    Goal alignment complete
                  </div>
                  <button className="px-6 py-3 rounded-xl bg-black text-white font-medium hover:opacity-90 transition">
                    Continue
                  </button>
                </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
      </div>
  );
}
