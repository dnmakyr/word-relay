import { useState, useMemo } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";

function App() {
  const WORD_SETS = {
    ONE: [
      "Ngủ",
      "Điện giật",
      "Đọc sách",
      "Kéo co",
      "Mang thai/Có thai/Mang bầu",
      "Con rắn",
      "Nhảy dây",
      "Dập lửa",
      "Đồng hồ",
      "Lắng nghe",
      "Cháy túi/Hết tiền",
      "Thắp hương",
      "Đầu óc",
      "Bắn cung",
      "Cắt tóc",
    ],

    TWO: [
      "Đá bóng",
      "Nheo mày/Nhíu mày",
      "Lái xe",
      "Mất đồ",
      "Điều hòa",
      "Gào thét",
      "Hít thở",
      "Ngủ gật",
      "Hôi hám/Hôi thối",
      "Con ếch",
      "Nhổ răng",
      "Che mắt",
      "Trái Đất",
      "Ru ngủ",
      "Cày ruộng",
    ],

    THREE: [
      "Ăn cơm",
      "Tung hứng",
      "Đạp xe",
      "Khởi động",
      "No bụng",
      "Chỉ trỏ",
      "Đau tim",
      "Đánh răng",
      "Phơi đồ",
      "Thân dưới",
      "Leo núi",
      "Nhảy múa/Khiêu vũ",
      "Chặt củi/Đốn củi",
      "Suy nghĩ",
      "Bàn là",
    ],

    FOUR: [
      "Xin chào",
      "Rụng tóc",
      "Khóc lóc",
      "Giữ thăng bằng",
      "Thân trên",
      "Nóng nực",
      "Đánh đàn",
      "Uống nước",
      "Câu cá",
      "Nhai kẹo",
      "Tứ chi",
      "Nhảy lò cò",
      "Thì thầm",
      "Cảm ơn",
      "Chụp ảnh",
    ],

    FIVE: [
      "Hát hò",
      "Chống đẩy",
      "Gieo hạt",
      "Mất đồ",
      "Hình tròn",
      "Quét nhà",
      "Thổi bong bóng",
      "Ngáp",
      "Vẩy rau",
      "Đói bụng",
      "Khám bệnh",
      "Chảy mồ hôi",
      "Điện giật",
      "Cái kéo",
      "Thư giãn",
    ],

    SIX: [
      "Giặt quần áo",
      "Kéo xà",
      "Đào đất/Xúc đất",
      "Nấu cơm/Nấu ăn",
      "Hói",
      "Xoay tròn",
      "Trồng cây/Trồng trọt",
      "Con rắn",
      "Lắng nghe",
      "Bật quạt",
      "Thổi nến",
      "Chân trần/Chân đất",
      "Cơ bắp",
      "Nhắn tin",
      "Gãy chân",
    ],
  };

  const [selectedSet, setSelectedSet] = useState(null);
  const [remainingWords, setRemainingWords] = useState([]);
  const [currentWord, setCurrentWord] = useState("");
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [gameFinished, setGameFinished] = useState(false);
  const [usedWords, setUsedWords] = useState([]);

  const totalWords = useMemo(() => {
    return selectedSet ? WORD_SETS[selectedSet].length : 0;
  }, [selectedSet]);

  const getRandomWord = (words) => {
    if (words.length === 0) {
      return null;
    }

    const randomBuffer = new Uint32Array(1);
    globalThis.crypto.getRandomValues(randomBuffer);
    const randomIndex = randomBuffer[0] % words.length;

    return {
      word: words[randomIndex],
      index: randomIndex,
    };
  };

  const startGame = (setName) => {
    const clonedWords = [...WORD_SETS[setName]];
    const next = getRandomWord(clonedWords);

    if (!next) {
      return;
    }

    clonedWords.splice(next.index, 1);

    setSelectedSet(setName);
    setRemainingWords(clonedWords);
    setCurrentWord(next.word);
    setCorrectAnswers(0);
    setGameFinished(false);
    setUsedWords([next.word]);
  };

  const nextTurn = (isCorrect) => {
    if (isCorrect) {
      setCorrectAnswers((prev) => prev + 1);
    }

    if (remainingWords.length === 0) {
      finishGame(isCorrect ? correctAnswers + 1 : correctAnswers);
      return;
    }

    const updatedWords = [...remainingWords];
    const next = getRandomWord(updatedWords);

    if (!next) {
      finishGame(isCorrect ? correctAnswers + 1 : correctAnswers);
      return;
    }

    updatedWords.splice(next.index, 1);

    setRemainingWords(updatedWords);
    setCurrentWord(next.word);
    setUsedWords((prev) => [...prev, next.word]);
  };

  const finishGame = (finalScore = correctAnswers) => {
    setCorrectAnswers(finalScore);
    setGameFinished(true);
    setCurrentWord("");
  };

  const resetGame = () => {
    setSelectedSet(null);
    setRemainingWords([]);
    setCurrentWord("");
    setCorrectAnswers(0);
    setGameFinished(false);
    setUsedWords([]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white p-6 flex items-center justify-center">
      <div className="w-full max-w-4xl">
        <div className="bg-slate-800/70 backdrop-blur rounded-3xl shadow-2xl p-8 border border-slate-700">
          <div className="text-center mb-8">
            <h1 className="text-5xl font-black tracking-tight mb-3">
              Tam Sao Thất Bản
            </h1>
            <p className="text-slate-300 text-lg">
              Chọn một bộ từ và diễn tả chúng để đồng đội đoán. Hãy xem bạn có thể đoán đúng bao nhiêu từ!
            </p>
          </div>

          {!selectedSet && (
            <div>
              <h2 className="text-2xl font-bold mb-6 text-center">
                Hãy chọn một bộ từ để bắt đầu chơi
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {Object.keys(WORD_SETS).map((setName) => (
                  <button
                    key={setName}
                    onClick={() => startGame(setName)}
                    className="bg-slate-700 hover:bg-indigo-600 transition-all duration-200 rounded-2xl p-6 text-left shadow-lg hover:scale-[1.02]"
                  >
                    <div className="text-xl font-bold mb-2">{setName}</div>
                    <div className="text-slate-300">
                      {WORD_SETS[setName].length} Từ
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {selectedSet && !gameFinished && (
            <div>
              <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-8">
                <div>
                  <div className="text-sm uppercase tracking-widest text-slate-400">
                    Bộ từ đang chơi
                  </div>
                  <div className="text-2xl font-bold">{selectedSet}</div>
                </div>

                <div className="flex gap-6 text-center">
                  <div>
                    <div className="text-sm text-slate-400">Điểm</div>
                    <div className="text-3xl font-black text-emerald-400">
                      {correctAnswers}
                    </div>
                  </div>

                  <div>
                    <div className="text-sm text-slate-400">Còn lại</div>
                    <div className="text-3xl font-black text-amber-400">
                      {remainingWords.length}
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-slate-900 rounded-3xl p-10 text-center mb-8 border border-slate-700 min-h-[260px] flex flex-col items-center justify-center">
                <div className="text-sm uppercase tracking-[0.4em] text-slate-500 mb-4">
                  Diễn tả từ
                </div>

                <div className="text-5xl sm:text-6xl font-black tracking-tight break-words">
                  {currentWord}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <button
                  onClick={() => nextTurn(false)}
                  className="bg-red-500 hover:bg-red-600 transition-all rounded-2xl py-5 text-2xl font-black shadow-lg"
                >
                  ✕ Sai
                </button>

                <button
                  onClick={() => nextTurn(true)}
                  className="bg-emerald-500 hover:bg-emerald-600 transition-all rounded-2xl py-5 text-2xl font-black shadow-lg"
                >
                  ✓ Đúng
                </button>

                <button
                  onClick={() => finishGame()}
                  className="bg-slate-700 hover:bg-slate-600 transition-all rounded-2xl py-5 text-xl font-bold shadow-lg"
                >
                  Kết thúc lượt chơi
                </button>
              </div>
            </div>
          )}

          {gameFinished && (
            <div className="text-center">
              <div className="text-sm uppercase tracking-[0.4em] text-slate-400 mb-4">
                Kết quả cuối cùng
              </div>

              <div className="text-7xl font-black text-emerald-400 mb-4">
                {correctAnswers}
              </div>

              <div className="text-2xl text-slate-200 mb-8">
                từ chính xác trong {totalWords} từ.
              </div>

              <div className="bg-slate-900 rounded-2xl p-6 mb-8 border border-slate-700 text-left">
                <div className="font-bold text-lg mb-4">Từ đã sử dụng</div>

                <div className="flex flex-wrap gap-2">
                  {usedWords.map((word) => (
                    <span
                      key={word}
                      className="bg-slate-700 px-3 py-2 rounded-full text-sm"
                    >
                      {word}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={() => startGame(selectedSet)}
                  className="bg-indigo-600 hover:bg-indigo-700 transition-all rounded-2xl px-8 py-4 text-xl font-bold shadow-lg"
                >
                  Chơi lại
                </button>

                <button
                  onClick={resetGame}
                  className="bg-slate-700 hover:bg-slate-600 transition-all rounded-2xl px-8 py-4 text-xl font-bold shadow-lg"
                >
                  Chọn bộ từ khác
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
