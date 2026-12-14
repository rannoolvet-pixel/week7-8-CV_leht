window.addEventListener('DOMContentLoaded', () => {
    fetch('person.json')
        .then(response => response.json())
        .then(data => {
            const fNameSpan = document.getElementById('fNameSpan');
            const lNameSpan = document.getElementById('lNameSpan');
            const ageSpan = document.getElementById('ageSpan');
            const emailSpan = document.getElementById('emailSpan');
            const numberSpan = document.getElementById('numberSpan');

            if (fNameSpan) fNameSpan.textContent = data.eesnimi;
            if (lNameSpan) lNameSpan.textContent = data.perekonnanimi;
            if (ageSpan) ageSpan.textContent = data.vanus;
            if (emailSpan) emailSpan.textContent = data.gmail;
            if (numberSpan) numberSpan.textContent = data.number;
        })
        .catch(error => console.error('Viga person.json lugemisel:', error));
});