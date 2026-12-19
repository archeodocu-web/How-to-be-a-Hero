# How to be a Hero · Testversion 1.1.49

Diese lokale Variante basiert auf der bereitgestellten 1.1.48. Die System-ID bleibt gleich. Die Update-Links zum Original sind aus dieser Kopie entfernt, damit ein Update die Änderungen nicht überschreibt.

## In einer Testumgebung ausprobieren

1. Foundry beenden und eine Sicherung von Welt und System anlegen. Für den Test einen getrennten Foundry-Datenordner und eine Testwelt oder Weltkopie verwenden.
2. Das ZIP im Testdatenordner unter `Data/systems/` entpacken. Die Datei `Data/systems/how-to-be-a-hero/system.json` muss dort genau eine Ordnerebene unter `systems` liegen. Die beiden Varianten mit gleicher System-ID lassen sich im selben Datenordner nicht parallel auswählen.
3. Foundry starten und die Testwelt öffnen. Für den Rückweg die Originalversion und den ursprünglichen Datenordner verwenden.

## Was sich am Spieltisch ändert

- Über Bogen und Kampf wechselst du zwischen dem vollständigen Bogen und der kompakten Leiste. Prüfe lange Namen, die Position des Waffensymbols und die Anzeige von LP, Mana, Rüstung und Effekten bei verschiedenen Fensterbreiten.
- Gib einen Teil eines Fähigkeitsnamens ein. Bei einem Treffer öffnet Enter den Würfeldialog. Esc leert die Suche.
- Der Dialog zeigt Zielwert und kritische Bereiche für einfache W100-Proben. ±5 und ±10 verändern den Modifikator, 0 setzt ihn zurück. Bei Zielwert 68 sind 1–6 kritische Erfolge und 97–100 kritische Misserfolge. Direkte Begabungsproben haben keinen kritischen Erfolgsbereich. Die farbigen Ergebnisse haben zusätzlich Text.
- Ein roher W100-Wert von 000 wird als 100 gewertet. Ein Zielwert von 0 bleibt 0. Die Umrechnung gilt weder für Schaden noch für zusammengesetzte Formeln. Die native Würfelanimation bleibt erhalten.
- Der Geistesblitz-Höchstwert wird aus der gerundeten Begabung berechnet. Bei 145 verteilten Punkten sind das 15 und damit 2 Geistesblitzpunkte. Der aktuelle Vorrat bleibt unverändert.
- Probiere Orange, Lesebrille und Schraubendreher beim Erstellen aus. Die zwölf Vorschläge wählen einen bestehenden Typ und ein Symbol. Ein Klick überschreibt die Zuordnung, „Automatisch“ aktiviert sie wieder. Weitere Symbole liegen unter „Typ und Einzelsymbol wählen“. Namen und einzelne Gegenstände bleiben erhalten. Die Vorlage ist keine neue Datenkategorie und fasst bestehende Gegenstände nicht automatisch zusammen.
- Im Magiereiter stehen verbleibendes oder fehlendes Mana vor dem Einsatz. Die Vorschau selbst verbraucht kein Mana.

## Prüfstand

Mit Node.js lässt sich im Systemordner `node tests/checks.mjs` ausführen. Die Tests prüfen unter anderem Zielwerte 0–100 mit allen Würfen 1–100, Begabungen, Parade, Geistesblitze, Katalogpfade und simulierte Eingaben. Die Anwendung wurde nicht in einer laufenden Foundry-Instanz getestet. Insbesondere das Layout, Drag-and-drop, Würfelanimationen, Berechtigungen und Modulkompatibilität sollten in der Testwelt geprüft werden. Der Kompatibilitätseintrag in system.json stammt aus der Vorlage.

[Grundregelwerk, insbesondere Seiten 8 und 21](https://howtobeahero.de/images/0/0c/HTBAH_A4_Regelwerk.pdf) · [W100-Schreibweise im Wiki unter „Würfeln auf Begabungsfähigkeiten“](https://howtobeahero.de/index.php/Land_der_sieben_Reiche). Für kritische Bereiche gelten hier die Regeln des Grundregelwerks.
