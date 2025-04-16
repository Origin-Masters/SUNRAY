# Sprints
(umgekehrt chronologisch zu führen)

## KW 17-18

### Aktuellen Stand
(Vorlag zur Ausfüllung)

### Feedback vom Auftraggeber
(Vorlag zur Ausfüllung)

### Zielsetzung

1. Erstellen Sie das Shell-Skript `autodeploy.sh` aus `autodeploy-template.sh`.
     * Passen Sie das Skript `autodeploy.sh` mit Ihren Daten an.
     * Testen Sie, dass das Skript auch aus Ihrem Rechner aus via VPN den Inhalt des Ordners `dist/` im Markov kopieren kann.
     * Die Seite [sunray/version.txt](https://markov.htwsaar.de/sunray/version.txt) hat den aktuellen Inhalt
2. Stellen Sie fest, dass Sie das aktuellen LTS von [Nodejs](https://nodejs.org/en/download) (22.14.x) und NPM auf Ihrem Rechner haben.

```shell
nvm install --lts
nvm use --lts
# output in Terminal: Now using node v22.14.0 (npm v10.9.2)
```
3. Initialisieren Sie diesen Ordner mit `npm init`.
4. Konfigurieren Sie das Build-System (=Bundler) `vite` in `package.json`,
   dass es einem Paar von Dateien `src/index.{html|js}` mit einfachem Inhalt bündelt und in Order `dist` ablegt.
5. Führen Sie ein Deployment der neuen Webseite aus und überprüfen Sie das Ergebnis.   


