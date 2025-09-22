import './App.css';
import React, { useState } from 'react';
import CharacterList from './CharacterList';
import CharacterDetail from './CharacterDetail';
import AddCharacterForm from './AddCharacterForm';

const initialCharacter = [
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
  const [character, setCharacter] = useState(initialCharacter);
  const [newName, setNewName] = useState('');
  const [newTeam, setNewTeam] = useState('');
  const [selectedCharacter, setSelectedCharacter] = useState(null);
  const handleCharacterClick = (karakterYangDiKlik) => {
    setSelectedCharacter(karakterYangDiKlik);
  };
  const handleAddCharacter = (newCharacter) => {
    setCharacter([...character, newCharacter]);
  }
  return (
    <>
      <CharacterList character={character} onCharacterClick={handleCharacterClick} selectedCharacter={selectedCharacter} />
      <CharacterDetail character={selectedCharacter} onClose={() => setSelectedCharacter(null)} />
      <AddCharacterForm onAddCharacter={handleAddCharacter} />
    </>
  );
}

//             e.preventDefault();
//             if (newName.trim() === '' || newTeam.trim() === '') {
//               alert('Nama dan Tim harus diisi!');
//               return;
//             }
//             const newCharacter = {
//               id: character.length + 1,
//               nama: newName,
//               tim: newTeam
//             };
//             setCharacter([...character, newCharacter]);
//             setNewName('');
//             setNewTeam('');
//         }
//   return (
//     <div className="App">
//       <h1> The Archivist's Scroll </h1>
//       <ul>
//         {character.map((char) => (
//           <li 
//           key={char.id} className={`item ${selectedCharacter?.id === char.id ? 'picked' : ''}`} onClick={() => handleCharacterClick(char)}>{char.nama}</li>
//         ))}
//       </ul>
//       <div>
//         {selectedCharacter ? (
//           <div>
//             <h2>Detail Karakter</h2>
//             <p>Nama: {selectedCharacter.nama}</p>
//             <p>Tim: {selectedCharacter.tim}</p>
//             <button onClick={() => setSelectedCharacter(null)}>tutup</button>
//           </div>
//         ) : (
//           <p>Klik pada nama karakter untuk melihat detailnya.</p>
//         )}
//         <form onSubmit={handleSubmit}>
//           <h2>Daftar Karakter</h2>
//           <input type="text" placeholder='Nama Karakter' value={newName} onChange={(e) => setNewName(e.target.value)} />
//           <input type="text" placeholder='Tim Karakter' value={newTeam} onChange={(e) => setNewTeam(e.target.value)} />
//           <button type='submit'>Tambah Karakter</button>
//         </form>
//         {/* <ul>
//           {character.map((char) => (
//             <Item key={char.id} char={char} isPicked={selectedCharacter?.id === char.id} />
//           ))}
//         </ul> */}
//       </div>
//     </div>
//   );

export default App;