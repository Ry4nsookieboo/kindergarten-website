const teachersJson = require('./teachers.json');

module.exports = function() {
  // Daftar guru untuk setiap kelas
  const toddlerTeachers = ['Miss Irma', 'Miss Nita', 'Miss Ayu', 'Miss Komang'];
  const casaTeachers = ['Miss Agung', 'Miss Tari', 'Miss Dewi'];
  
  // Memisahkan guru berdasarkan kategori
  const founder = teachersJson.list.filter(teacher => teacher.title === 'Founder');
  const toddlerCommunity = teachersJson.list.filter(teacher => 
    toddlerTeachers.includes(teacher.name));
  const casaDeiBambini = teachersJson.list.filter(teacher => 
    casaTeachers.includes(teacher.name));
  
  return {
    founder: founder,
    toddlerCommunity: toddlerCommunity,
    casaDeiBambini: casaDeiBambini
  };
};