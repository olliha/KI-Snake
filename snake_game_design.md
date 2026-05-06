# Snake Game Design-Konzept (Modern-Glatt)

Dieses Dokument fasst die wichtigsten Erkenntnisse und Design-Entscheidungen für die Entwicklung eines modernen Snake-Spiels zusammen.

## 1. Spielmechanik: Wand-Kollision vs. Wrap-Around
*   **Entscheidung:** Hybrid-Ansatz oder Einstellungs-Option.
*   **Wrap-Around (Gleiten):** Ideal für ein entspanntes "Zen"-Erlebnis und Gelegenheitsspieler. Erhöht den Spielfluss.
*   **Wand-Kollision (Tod):** Die klassische Herausforderung. Erhöht die Spannung und den Schwierigkeitsgrad.
*   **Empfehlung:** Ein Toggle in den Optionen ("Classic" vs. "Modern") bietet die beste User Experience.

## 2. Visuelles Design (Aesthetic: Modern-Glatt)
*   **Farbe der Schlange:** Ein dynamischer Verlauf von **Neon-Türkis (`#00F2FE`)** am Kopf zu **Tiefblau (`#4FACFE`)** am Ende.
*   **Effekte:** 
    *   **Glow:** Ein weicher Außenleuchten-Effekt (Box-Shadow), um die Schlange "lebendig" wirken zu lassen.
    *   **Interpolierte Bewegung:** Keine harten Grid-Sprünge, sondern flüssige, weiche Übergänge zwischen den Feldern.
    *   **Abgerundete Formen:** Segmente sollten stark abgerundete Ecken oder Kreisformen haben.
*   **Hintergrund:** Dunkles Grau oder Navy-Blau mit einem sehr dezenten Punkteraster.
*   **UI:** Minimalistisch mit Glassmorphism-Elementen (Transparenz und Blur).

## 3. Top 3 Kern-Features

### Klassische Basis
1.  **180-Grad-Sperre:** Verhindert, dass die Schlange direkt in sich selbst zurücklenken kann (Input-Validierung).
2.  **Steigender Schwierigkeitsgrad:** Erhöhung der Geschwindigkeit und Platzmangel durch wachsende Länge.
3.  **Präzise Kollision:** Saubere Erkennung von Self-Collision und eine Spawn-Logik, die Futter nie auf dem Körper der Schlange platziert.

### Modernes "Juice"
1.  **Visuelles Feedback:** Partikeleffekte beim Essen von Futter und ein kurzes "Pulsieren" des Schlangenkörpers.
2.  **Smooth Turns:** Optische Abrundung der Ecken beim Abbiegen, um den "glatten" Look zu unterstützen.
3.  **Ghost-Trail:** Ein dezenter Schweif, der die Geschwindigkeit optisch untermalt.

## 4. Farbkontrast-Regeln
*   **Schlange vs. Futter:** Niemals die gleiche Farbe! Empfehlung: Rotes oder goldenes Futter für die türkise Schlange.
*   **Barrierefreiheit:** Kontrastreiche Farben wählen, damit das Spiel auch für Menschen mit Farbfehlsichtigkeit spielbar bleibt (z.B. Blau/Gelb Kombination).
