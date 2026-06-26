import { useState } from 'react';

const Flashcard = ({ card }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div 
      className="group perspective-1000 w-full h-64 cursor-pointer"
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <div className={`relative w-full h-full duration-500 transform-style-3d transition-all ${isFlipped ? 'rotate-y-180' : ''}`}>
        
        {/* Front Side */}
        <div className="absolute w-full h-full bg-white border-2 border-blue-100 rounded-xl shadow-lg p-6 flex flex-col items-center justify-center backface-hidden">
          <span className="text-xs font-bold text-blue-500 uppercase mb-2">Question</span>
          <p className="text-xl text-center font-medium text-gray-800">{card.question}</p>
        </div>

        {/* Back Side */}
        <div className="absolute w-full h-full bg-blue-600 rounded-xl shadow-lg p-6 flex flex-col items-center justify-center backface-hidden rotate-y-180">
          <span className="text-xs font-bold text-blue-200 uppercase mb-2">Answer</span>
          <p className="text-lg text-center font-medium text-white">{card.answer}</p>
        </div>

      </div>
    </div>
  );
};
export default Flashcard;