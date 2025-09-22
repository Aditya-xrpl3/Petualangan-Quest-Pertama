import { useState } from 'react';

function AddCharacterForm({ onAddCharacter }) {
  const [newName, setNewName] = useState('');
  const [newTeam, setNewTeam] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (newName.trim() === '' || newTeam.trim() === '') {
      alert('Nama dan Tim harus diisi!');
      return;
    }
    const newCharacter = {
      id: Date.now(), // Unique ID based on timestamp
      nama: newName,
      tim: newTeam
    };
    onAddCharacter(newCharacter);
    setNewName('');
    setNewTeam('');
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Nama"
        value={newName}
        onChange={(e) => setNewName(e.target.value)}
      />
      <input
        type="text"
        placeholder="Tim"
        value={newTeam}
        onChange={(e) => setNewTeam(e.target.value)}
      />
      <button type="submit">Tambah Karakter</button>
    </form>
  );
}

export default AddCharacterForm;