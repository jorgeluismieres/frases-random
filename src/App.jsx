import { useState } from "react";
import phrases from "./data/phrases.json";
import PhraseBox from "./components/PhraseBox";
import ButtonChange from "./components/ButtonChange";
import "./App.css";

const COLORS = [
  "#f1c40f",
  "#e67e22",
  "#1abc9c",
  "#9b59b6",
  "#3498db",
  "#e74c3c",
  "#2ecc71",
  "#8e44ad",
];

const randomIndex = (max) => Math.floor(Math.random() * max);

const getRandomPhrase = () => phrases[randomIndex(phrases.length)];

const getRandomColor = () => COLORS[randomIndex(COLORS.length)];

function App() {
  const [current, setCurrent] = useState(getRandomPhrase());

  const [bgColor, setBgColor] = useState(getRandomColor());

  const handleChange = () => {
    setCurrent(getRandomPhrase());
    setBgColor(getRandomColor());
  };

  return (
    <div className="app" style={{ backgroundColor: bgColor }}>
      <div className="card">
        <h1 className="title">Fortune Cookies 🍪</h1>
        <PhraseBox phrase={current.phrase} author={current.author} />
        <ButtonChange onClick={handleChange} />
      </div>
    </div>
  );
}

export default App;
