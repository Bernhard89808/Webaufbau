// Diese Funktion steuert den Seitenwechsel und die aktiven Navigations-Buttons
function verwalteSeitenwechsel() {
    // 1. Alle Sektionen ausblenden
    document.querySelectorAll('.tab-content').forEach(section => {
        section.style.display = 'none';
    });
    
    // 2. Bei allen Navigations-Buttons die aktive Unterstreichung entfernen
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Aktuelle ID aus der URL auslesen (z.B. #about)
    let aktuellerHash = window.location.hash;
    
    // 3. Wenn kein Hash da ist oder die Startseite (#home) aktiv ist
    if (!aktuellerHash || aktuellerHash === '#home') {
        document.getElementById('home').style.display = 'block';
        // Keine Unterstreichung nötig, da wir auf der Startseite sind
    } else {
        // Die gewählte Sektion anzeigen
        let zielSektion = document.querySelector(aktuellerHash);
        if (zielSektion) {
            zielSektion.style.display = 'block';
            
            // Den passenden Button in der Navigation finden und unterstreichen
            let passenderButton = document.querySelector(`.nav-links a[href="${aktuellerHash}"]`);
            if (passenderButton) {
                passenderButton.classList.add('active');
            }
        } else {
            // Falls die ID nicht existiert, zurück zur Startseite
            document.getElementById('home').style.display = 'block';
        }
    }
}

// Lausche darauf, wenn ein Button geklickt wird oder die Seite neu lädt
window.addEventListener('hashchange', verwalteSeitenwechsel);
window.addEventListener('load', verwalteSeitenwechsel);


// Lausche darauf, wenn ein Button geklickt wird oder die Seite neu lädt
window.addEventListener('hashchange', verwalteSeitenwechsel);
window.addEventListener('load', verwalteSeitenwechsel);

// --- Hamburger & Portfolio Overlay Logik ---

document.addEventListener('DOMContentLoaded', () => {
    const hamburgerTrigger = document.getElementById('hamburgerTrigger');
    const closeOverlay = document.getElementById('closeOverlay');
    const portfolioOverlay = document.getElementById('portfolioOverlay');
    const body = document.body;

    // Funktion zum Öffnen des Overlays
    function openPortfolio() {
        portfolioOverlay.classList.add('is-open');
        hamburgerTrigger.classList.add('is-active');
        body.classList.add('no-scroll'); // Verhindert Scrollen im Hintergrund
    }

    // Funktion zum Schließen des Overlays
    function closePortfolio() {
        portfolioOverlay.classList.remove('is-open');
        hamburgerTrigger.classList.remove('is-active');
        body.classList.remove('no-scroll');
    }

    // Event Listener für Klicks
    hamburgerTrigger.addEventListener('click', openPortfolio);
    closeOverlay.addEventListener('click', closePortfolio);

    // Schließen, wenn man außerhalb des Inhalts auf das Overlay klickt
    portfolioOverlay.addEventListener('click', (e) => {
        if (e.target === portfolioOverlay) {
            closePortfolio();
        }
    });

    // Schließen-Bonus: Wenn man eine normale Navigations-Taste klickt, 
    // soll das Portfolio (falls offen) auch zugehen
    document.querySelectorAll('.nav-btn, .logo a').forEach(btn => {
        btn.addEventListener('click', closePortfolio);
    });
});