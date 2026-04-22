const createBtn = document.querySelector('.create-btn');
const resultDiv = document.querySelector('.result');
const genderSwitch = document.querySelector('.gender-switch');

const maleNames = ["Евгений", "Александр", "Дмитрий", "Артемий", "Иван", "Михаил"];
const maleSurnames = ["Иванов", "Лебедев", "Титов", "Петров", "Сидоров", "Кузнецов"];

const femaleNames = ["Анна", "Анастасия", "Екатерина", "Ольга", "Татьяна", "Наталья"];
const femaleSurnames = ["Иванова", "Лебедева", "Титова", "Петрова", "Сидорова", "Кузнецова"];

const professions = ["Алхимик", "Учитель", "Врач", "Инженер", "Художник", "Музыкант"];

createBtn.addEventListener('click', () => {
    const isFemale = genderSwitch.checked;
    
    let randomName, randomSurname;
    
    if (isFemale) {
        randomName = femaleNames[Math.floor(Math.random() * femaleNames.length)];
        randomSurname = femaleSurnames[Math.floor(Math.random() * femaleSurnames.length)];
    } else {
        randomName = maleNames[Math.floor(Math.random() * maleNames.length)];
        randomSurname = maleSurnames[Math.floor(Math.random() * maleSurnames.length)];
    }
    
    const randomProfession = professions[Math.floor(Math.random() * professions.length)];
    const randomAge = Math.floor(Math.random() * 50) + 18;
    
    const character = {
        name: randomName,
        surname: randomSurname,
        age: randomAge,
        profession: randomProfession
    };
    
    const characterDiv = document.createElement('div');
    characterDiv.className = 'character-card';
    
    for (let key in character) {
        const paragraph = document.createElement('p');
        paragraph.textContent = `${key}: ${character[key]}`;
        characterDiv.appendChild(paragraph);
    }
    
    resultDiv.appendChild(characterDiv);
});