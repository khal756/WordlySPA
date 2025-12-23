const form = document.getElementById('search-form');
const input = document.getElementById('word-input');
const results = document.getElementById('results');

form.addEventListener('submit', async (e) => {
  e.preventDefault(); // Prevent page reload
  const word = input.value.trim();
  results.innerHTML = 'Loading...';

  try {
    const response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`);
    if (!response.ok) throw new Error('Word not found');
    const data = await response.json();

    displayWord(data[0]);
  } catch (err) {
    results.innerHTML = `<p style="color:red;">${err.message}</p>`;
  }
});

function displayWord(wordData) {
  const { word, phonetics, meanings } = wordData;
  const phonetic = phonetics[0]?.text || '';
  const definitions = meanings.map(m => 
    `<p><strong>${m.partOfSpeech}:</strong> ${m.definitions[0].definition}</p>`).join('');

  results.innerHTML = `
    <h2>${word} ${phonetic}</h2>
    ${definitions}
  `;
}
