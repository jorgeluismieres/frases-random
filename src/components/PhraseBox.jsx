function PhraseBox({ phrase, author }) {
  return (
    <div className="phrase-box">
      <p className="phrase">"{phrase}"</p>
      <h4 className="author">— {author}</h4>
    </div>
  );
}

export default PhraseBox;
