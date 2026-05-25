import React from "react";
import "./card.css"
import {
  FaChartBar,
  FaRegClock,
  FaDollarSign,
  FaSyncAlt,
  FaArrowRight,
} from "react-icons/fa";

const cards = [
  {
    id: 1,
    icon: <FaChartBar />,
    title: "Equity or Stocks",
  },
  {
    id: 2,
    icon: <FaRegClock />,
    title: "Future & Options",
  },
  {
    id: 3,
    icon: <FaDollarSign />,
    title: "US Stocks",
  },
  {
    id: 4,
    icon: <FaSyncAlt />,
    title: "Alternative Investment Funds",
  },
];

const Card = () => {
  return (
    <div className="investment-wrapper">
      <div className="investment-container">
        <h2 className="heading">A World Of Investment Opportunities</h2>

        <div className="card-grid">
          {cards.map((item) => (
            <div className="investment-card" key={item.id}>
              <div className="icon-box">{item.icon}</div>

              <h3>{item.title}</h3>

              <div className="arrow">
                <FaArrowRight />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Card;