import React, { useState } from "react";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";
import "../../CSS/Accordian.css";

function Accordion() {
  const items = [
    {
      title: "JavaScript Basics",
      content: "Learn variables, functions, and loops in JavaScript.",
    },
    {
      title: "React.js Overview",
      content: "Understand components, state, and props in React.",
    },
    {
      title: "Node.js",
      content: "Basics of server-side development with Node.js.",
    },
    {
      title: "Full-Stack Development",
      content: "Build full-stack apps with React and Node.js.",
    },
  ];

  const [isOpenNumber, setIsOpenNumber] = useState<number | null>(null);
  const toggleOpen = (i: number | null) => {
    setIsOpenNumber(i === isOpenNumber ? null : i);
  };
  return (
    <div>
      {items.length === 0 ? (
        <p>No items avalaible</p>
      ) : (
        <div>
          {items.map((item, index) => {
            return (
              <div key={index} className="accordion">
                <div
                  className="accordion-item"
                  onClick={() => toggleOpen(index)}
                >
                  <div className="accordion-title">{item.title}</div>
                    {isOpenNumber === index ? (
                      <FaChevronUp color="black"/>
                    ) : (
                      <FaChevronDown color="black"/>
                    )}
                </div>
                <div>
                  {isOpenNumber === index && (
                    <div className="accordion-content">
                      <p>{item.content}</p>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}{" "}
    </div>
  );
}

export default Accordion;
