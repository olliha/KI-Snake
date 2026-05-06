# Projektplan: Modernes Snake-Spiel (Step-by-Step)

Dieser Plan beschreibt die Umsetzung eines einfachen, aber modern wirkenden Snake-Spiels basierend auf dem Design-Konzept.

## Phase 1: Setup & Grundstruktur
1.  **Technologie-Wahl:** HTML5 Canvas mit JavaScript (einfachste Methode für flüssige Grafiken).
2.  **HTML-Gerüst:** Erstellen einer `index.html` mit einem `<canvas>` Element.
3.  **CSS-Styling:** Hintergrund dunkel setzen und das Canvas zentrieren.

## Phase 2: Die Kern-Engine (Das Fundament)
1.  **Grid & Initialisierung:**
    *   Spielfeld in Quadrate unterteilen (z. B. 20x20 Pixel).
    *   Startposition der Schlange und des Futters festlegen.
2.  **Der Game-Loop:**
    *   `requestAnimationFrame` nutzen (für flüssige 60 FPS statt abgehackter Intervalle).
    *   Logik für das Timing implementieren (damit die Schlange nicht zu schnell rast).
3.  **Input-Handling:**
    *   Keyboard-Events (`ArrowKeys`) abfangen.
    *   **180-Grad-Sperre:** Prüfen, ob die neue Richtung nicht exakt entgegengesetzt zur aktuellen ist.

## Phase 3: Mechaniken & Logik
1.  **Bewegungs-Logik:**
    *   Neues Kopf-Segment in Bewegungsrichtung hinzufügen.
    *   Letztes Schwanz-Segment entfernen (außer Futter wurde gegessen).
2.  **Kollisions-System:**
    *   **Wand-Check:** Entweder Spiel beenden oder **Wrap-Around** (Position auf die Gegenseite setzen).
    *   **Self-Collision:** Prüfen, ob der Kopf die Koordinaten eines Körpersegments berührt.
3.  **Wachstums-System:**
    *   Wenn Kopf-Koordinaten == Futter-Koordinaten: Schlange wächst, Score steigt, neues Futter spawnt.

## Phase 4: Visuelles "Modern-Glatt" Upgrade
1.  **Styling der Schlange:**
    *   `LinearGradient` für den Körper (Türkis -> Blau).
    *   `ShadowBlur` für den Glow-Effekt hinzufügen.
    *   `arc` oder `roundRect` statt einfacher Quadrate für abgerundete Segmente nutzen.
2.  **Futter-Design:**
    *   Kontrastfarbe (z. B. ein pulsierendes Rot oder Gold).
3.  **Interpolation (Smooth Movement):**
    *   Die Schlange nicht springen lassen, sondern die Position zwischen zwei Grid-Punkten flüssig berechnen.

## Phase 5: UI & Polishing
1.  **Score-Anzeige:** Ein minimalistisches Overlay mit Glassmorphism-Effekt.
2.  **Game-Over Screen:** Ein schlichtes Menü zum Neustarten.
3.  **Speed-Scaling:** Alle 5 Punkte die Basis-Geschwindigkeit leicht erhöhen.

---

## Nächste Schritte
*   [ ] `index.html` und `style.css` anlegen.
*   [ ] Grundlegende Bewegungslogik in `script.js` schreiben.
*   [ ] Kollisionen testen.
*   [ ] Grafik-Effekte hinzufügen.
