// promena teme
document.addEventListener('DOMContentLoaded', () => {
    const dugmeTema = document.getElementById('dugme-tema');
    dugmeTema.addEventListener('click', () => {
        document.body.classList.toggle('dark');
    });

    // Validacija forme
    const forma = document.getElementById('kontakt-forma');
    if (forma) {
        forma.addEventListener('submit', e => {
            const email = document.getElementById('email').value;
            if (!email.includes('@')) {
                alert('Unesite ispravnu email adresu.');
                e.preventDefault();
            }
        });
    }
});
// Jednostavan JS primer: poruka u konzoli
document.addEventListener("DOMContentLoaded", () => {
  console.log("Radionica sveća – sajt je učitan!");
});