import React, { useState } from "react";
// import './styles.css'
function ChipsInput() {

  const [label, setLabel] = useState("");

const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setLabel(e.target.value);
}

const [chipList, setChipList] = useState<string[]>([]);

const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
        const trimmed = label.trim();
        if (!trimmed) return; // don't add empty chips
        setChipList((prev) => [...prev, trimmed]);
        setLabel("");
        e.preventDefault();
    }
}

  const handleDeleteChip = (i:number) => {
    setChipList((prev) => prev.filter((_, idx) => idx !== i));
  }

  return (
    <div className='main-container'>
      <h2>Chips Input</h2>
      <input
        type="text"
        value={label}
        onChange={handleChange} 
        placeholder="Type a chip and press tag"
        className="input"
        onKeyDown={handleKeyDown}
      />
      {
        chipList.length > 0 && chipList.map((chip, index) => {
          return (
            <div>
              <p>{chip}</p>
              <button onClick={() => handleDeleteChip(index)}>X</button>
            </div>
          )
        })
      }
    </div>
  );
}

export default ChipsInput;