import './App.css';
import React, { useState } from 'react';

const character = [
  { id: 1, nama: 'Monkey D. Luffy', tim: 'Bajak Laut Topi Jerami'},
  { id: 2, nama: 'Roronoa Zoro', tim: 'Bajak Laut Topi Jerami'},
  { id: 3, nama: 'Saitama', tim: 'Asosiasi Pahlawan' },
  { id: 4, nama: 'Genos', tim: 'Asosiasi Pahlawan' },
];

// export default function characterList() {

// const listItems = character.map(char =>
//     function handleClick() {
//       alert('Tim:' + char.tim);
//        return (
//       <li key={char.id} onClick={handleClick}>
//         {char.nama}
//       </li>
//     );
//   });
function App() {
  const [selectedCharacter, setSelectedCharacter] = useState(null);
  const handleCharacterClick = (karakterYangDiKlik) => {
    setSelectedCharacter(karakterYangDiKlik);
  };
function Item({ char, isPicked }) {
  return <li className={`item ${isPicked ? 'picked' : ''}`}>{char.nama}</li>
}
  return (
    <div className="App">
      <h1> The Archivist's Scroll </h1>
      <ul>
        {character.map((char) => (
          <li key={char.id} onClick={() => handleCharacterClick(char)}>{char.nama}</li>
        ))}
      </ul>
      <div>
        {selectedCharacter ? (
          <div>
            <h2>Detail Karakter</h2>
            <p>Nama: {selectedCharacter.nama}</p>
            <p>Tim: {selectedCharacter.tim}</p>
            <button onClick={() => setSelectedCharacter(null)}>tutup</button>
          </div>
        ) : (
          <p>Klik pada nama karakter untuk melihat detailnya.</p>
        )}
        

      </div>
    </div>
  );
}

export default App;
