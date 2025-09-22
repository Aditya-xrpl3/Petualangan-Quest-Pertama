function CharacterDetail({ character, onClose }) {
  if (!character) {
    return <p>Klik pada nama karakter untuk melihat detailnya.</p>;
  }

  return (
    <div>
      <h2>Detail Karakter</h2>
      <p>Nama: {character.nama}</p>
      <p>Tim: {character.tim}</p>
      <button onClick={onClose}>tutup</button>
    </div>
  );
}

export default CharacterDetail;