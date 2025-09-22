function CharacterList({ character, onCharacterClick, selectedCharacter }) {
  return (
    <ul>
      {character.map((char) => (
        <li 
        key={char.id} className={`item ${selectedCharacter?.id === char.id ? 'picked' : ''}`} onClick={() => onCharacterClick(char)}>{char.nama}</li>
      ))}
    </ul>
  );
}

export default CharacterList;