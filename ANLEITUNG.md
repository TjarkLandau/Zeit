# Zeiterfassung einrichten

## 1. App ins Internet stellen

Der NFC-Chip öffnet einen Link. Deshalb braucht die App eine https-Adresse. Kostenlos geht das mit GitHub Pages:

1. Auf github.com anmelden und ein neues öffentliches Repository anlegen, zum Beispiel `zeit`.
2. Alle Dateien aus diesem Ordner hochladen („Add file“, dann „Upload files“).
3. Unter „Settings“, „Pages“ bei „Branch“ `main` auswählen und speichern.
4. Nach etwa einer Minute ist die App unter `https://DEINNAME.github.io/zeit/` erreichbar.

Öffentlich ist nur die leere App. Deine Zeiten bleiben im Browser deines Handys.

## 2. Chip beschreiben

Du brauchst einen beschreibbaren NFC-Chip, zum Beispiel NTAG213.

- **Android mit Chrome:** App öffnen, „Einstellungen“, „Chip beschreiben“, Chip an die Rückseite halten.
- **iPhone:** In der App unter „Einstellungen“ den Link kopieren. Dann mit der App „NFC Tools“ als URL auf den Chip schreiben.

## 3. Benutzen

Handy entsperren und an den Chip halten. Das iPhone zeigt eine Mitteilung, die du antippst.

| Zustand | Was der Chip macht |
|---|---|
| Nicht eingestempelt | Startet die Arbeit |
| Arbeit läuft, noch keine Pause gemacht | Pausiert den Timer und startet die Frühstückspause |
| Arbeit läuft, Frühstückspause schon gemacht | Pausiert den Timer und startet die Mittagspause |
| Arbeit läuft, Mittagspause schon gemacht | Feierabend |
| Pause läuft | Beendet die Pause, der Timer läuft weiter |

Lässt du das Frühstück aus, starte die Mittagspause mit dem Knopf „Mittagspause“ in der App. Machst du keine Mittagspause, tippe für den Feierabend auf „Feierabend“ in der App.

Ohne Chip geht es genauso: Der große Knopf in der App macht immer denselben nächsten Schritt wie der Chip.

## Wichtig für deine Daten

- Die Zeiten liegen nur in dem Browser, in dem du die App benutzt. Nimm immer den Standardbrowser des Handys, denn dort öffnet auch der Chip den Link.
- **Android:** In Chrome kannst du die App über das Menü zum Startbildschirm hinzufügen.
- **iPhone:** Lege die App nicht auf den Home-Bildschirm. Sie hätte dort einen eigenen Speicher, und der Chip würde in Safari stempeln. Nimm stattdessen ein Lesezeichen.
- **iPhone:** Safari kann die Daten löschen, wenn du die App länger als eine Woche nicht benutzt. Speichere vor dem Urlaub eine Sicherung („Einstellungen“, „Sicherung speichern“).
