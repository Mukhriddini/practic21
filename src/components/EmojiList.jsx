function EmojiList({ emojis }) {
  return (
    <div className="emoji-list">
      {emojis.map((emoji) => (
        <div className="emoji-list-item" key={emoji.id}>
          <span className="emoji-icon">{emoji.symbol}</span>
          <span className="emoji-title">{emoji.title}</span>
          <span className="emoji-keywords">{emoji.keywords}</span>
        </div>
      ))}
    </div>
  );
}

export default EmojiList;
