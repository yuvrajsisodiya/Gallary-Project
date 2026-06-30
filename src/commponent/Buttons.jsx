import React from "react";

const Buttons = ({
  disp,
  useIndx,
  setIdx,
  setdisp,
  setUserData,
}) => {
  return (
    <div
      className={`${disp ? "flex" : "hidden"} justify-center items-center p-5 gap-10`}
    >
      <button
        style={{ opacity: useIndx === 1 ? 0.5 : 1 }}
        className="bg-amber-300 py-2 px-5 text-2xl rounded active:scale-95"
        onClick={() => {
          if (useIndx > 1) {
            setIdx(useIndx - 1);
            setdisp(false);
            setUserData([]);
          }
        }}
      >
        Prev
      </button>

      <h1 className="px-4 py-2 bg-black text-white text-2xl rounded">
        Page {useIndx}
      </h1>

      <button
        className="bg-amber-300 py-2 px-5 text-2xl rounded active:scale-95"
        onClick={() => {
          setUserData([]);
          setdisp(false);
          setIdx(useIndx + 1);
        }}
      >
        Next
      </button>
    </div>
  );
};

export default Buttons;