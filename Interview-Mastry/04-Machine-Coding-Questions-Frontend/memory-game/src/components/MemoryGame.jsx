import { useEffect, useState } from "react";

const MemoryGame = () => {
  const [gridSize, setGridSize] = useState(4);

  const [cards, setcards] = useState([]);

  const [flipped, setFlipped] = useState([]);
  const [solved, setSolved] = useState([]);
  const [disabled, setDisabled] = useState(false);

  const [won, setWon] = useState(false);

  const handleGridSizeChange = (e) => {
    const size = parseInt(e.target.value, 10);
    if (!isNaN(size) && size >= 2 && size <= 10) {
      setGridSize(size);
    }
  };

  const initializedGame = () => {
    const totalCards = gridSize * gridSize;

    const pairCount = Math.floor(totalCards / 2);

    const numbers = [...Array(pairCount).keys()].map((key) => key + 1);
    const shuffulledCard = [...numbers, ...numbers]
      .sort(() => Math.random() - 0.5)
      .slice(0, totalCards)
      .map((number, index) => ({ id: index, number }));
    setcards(shuffulledCard);
    setFlipped([]);
    setSolved([]);
    setWon(false);
  };

  useEffect(() => {
    initializedGame();
  }, [gridSize]);

  const checkMatch = (secondId) => {
    const [firstId] = flipped;
    console.log(
      "Checking match:",
      cards[firstId].number,
      cards[secondId].number
    );
    if (cards[firstId].number === cards[secondId].number) {
      setSolved([...solved, firstId, secondId]);
      console.log("Match found! New solved array:", [
        ...solved,
        firstId,
        secondId,
      ]);
    }
    setTimeout(() => {
      setFlipped([]);
      setDisabled(false);
    }, 1000);
  };

  const handleClick = (id) => {
    if (disabled || won || flipped.includes(id) || solved.includes(id)) return;
    if (flipped.length === 0) {
      setFlipped([id]);
    } else {
      setFlipped([...flipped, id]);
      setDisabled(true);
      checkMatch(id);
    }
  };

  const isFlipped = (id) => {
    return flipped.includes(id) || solved.includes(id);
  };
  const isSolved = (id) => solved.includes(id);

  useEffect(() => {
    if (solved.length === cards.length && cards.length > 0) {
      setWon(true);
    }
  }, [solved, cards]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
      <h1 className="text-3xl font-bold mb-6">Memory Game</h1>
      <div className="mb-4 flex space-x-4">
        <div>
          <label htmlFor="gridSize" className="mr-2">
            Grid Size: (max 10)
          </label>
          <input
            type="number"
            id="gridSize"
            min="2"
            max="10"
            value={gridSize}
            onChange={handleGridSizeChange}
            disabled={won}
            className={`border-2 border-gray-400 rounded px-2 py-1 w-16 ${
              won ? "bg-gray-200 cursor-not-allowed" : ""
            }`}
          />
        </div>
        <div className="">
          <label htmlFor="gridSize" className="mr-2">
            Grid Size: (max 10)
          </label>
          <input
            type="number"
            id="gridSize"
            min="2"
            max="10"
            value={gridSize}
            onChange={handleGridSizeChange}
            disabled={won}
            className={`border-2 border-gray-400 rounded px-2 py-1 w-16 ${
              won ? "bg-gray-200 cursor-not-allowed" : ""
            }`}
          />
        </div>
      </div>
      <div
        className={`grid gap-2 mb-4`}
        style={{
          gridTemplateColumns: `repeat(${gridSize}, minmax(0, 1fr))`,
          width: `min(100%, ${gridSize * 5.5}rem)`,
        }}
      >
        {cards.map((card) => (
          <div
            key={card.id}
            className={`aspect-square flex items-center justify-center text-xl font-bold rounded-lg cursor-pointer transition-all duration-300 ${
              isFlipped(card.id)
                ? isSolved(card.id)
                  ? "bg-emerald-500 text-white"
                  : "bg-cyan-700 text-yellow-500"
                : "bg-gray-400 text-teal-900"
            }`}
            onClick={() => handleClick(card.id)}
            role="button"
            aria-pressed={isFlipped(card.id)}
          >
            {isFlipped(card.id) ? card.number : "?"}
          </div>
        ))}
      </div>
      {won && (
        <div className="mt-4 text-4xl font-bold text-emerald-500 animate-bounce">
          You Won!
        </div>
      )}
      <button
        onClick={initializedGame}
        className="mt-4 px-4 py-2 bg-emerald-700 text-white rounded-xl hover:bg-green-700 transition-colors"
      >
        {won ? "Play Again" : "Reset"}
      </button>
    </div>
  );
};

export default MemoryGame;
