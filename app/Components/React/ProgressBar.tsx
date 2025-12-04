import React, { useState } from 'react';

function ProgressBar() {
    const [progressBar, setProgressBar] = useState(0);

    const handleProgressBar = (diff: number) => {
        setProgressBar((prev) => {
            const next = prev + diff;

            if (next < 0) return 0;
            if (next > 100) return 100;
            return next;
        })
    }

    const changeColor = () => {
        if (progressBar < 40) return "red";
        if (40 <= progressBar && progressBar < 80) return "orange";
        return "green";
    }

    const contextbar = {
        border: "1px solid black",
        width: "300px",
        height: "24px",
        overflow: "hidden",
        borderRadius: "10px"
    }

    const barPercent = {
        height: "100%",
        backgroundColor: changeColor(),
        width: `${progressBar}%`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative" as const

    }

    return (
        <div>
            {/* Implement the ProgressBar component logic here */}
            <div style={contextbar}>
                <div style={barPercent}>{progressBar}%</div>
            </div>

            <button onClick={() =>handleProgressBar(-10)}> -10 %</button>
            <button onClick={() => handleProgressBar(10)}> +10 %</button>
        </div>
    );
}

export default ProgressBar;
