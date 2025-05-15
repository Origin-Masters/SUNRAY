# Sprints
(umgekehrt chronologisch zu führen)
## KW 20-22

### Aktuellen Stand
* Vitest + Test coverage
* API Zugriff Nasa 
* Erkennung der Location des Benutzers mittels API 
* Erweitere Nutzereingabe
* Graphische Darstellung der Daten mittels JSXGraph

### Feedback vom Auftraggeber
### Zielsetzung
* Overlay überarbeiten – Anpassung an verschiedene Gerätegrößen (responsive Design)
* JavaScript-Code aufräumen – Entflechten, strukturieren und modularer gestalten
* Vitest-Test-coverage erweitern – Verbesserung der Codequalität durch mehr Tests
* API-Abfragen optimieren – Zeitraum-basierte Datenabfrage und grafische Darstellung integrieren

## KW 20-21

* Test driven development praktizieren (= Unittest während der Entwicklung schreiben, nicht nachher)
* Repository aufräumen, alle Source Code in jegliche Form in Unterordner `src` platzieren.
  Setzt `root: 'src'` in vite.config.js
 
## KW 19-20

### Aktuellen Stand

* CSS 
* JSXGraph Basic
* Vite
* Autodeploy funktioniert

### Feedback vom Auftraggeber

* Kommunikation

### Zielsetzung


* Untersuchen unterschiedlichen Datenquellen von Sonnen-Energie, u.a.
  * [Copernicus](https://cds.climate.copernicus.eu/datasets/reanalysis-era5-land?tab=download)
  * [PHOTOVOLTAIC GEOGRAPHICAL INFORMATION SYSTEM](https://re.jrc.ec.europa.eu/pvg_tools/en/)
  * [The Joint Research Centre: EU Science Hub](https://joint-research-centre.ec.europa.eu/photovoltaic-geographical-information-system-pvgis/pvgis-data-download/nsrdb-solar-radiation_en)
  * [Global Solar Atlas](https://globalsolaratlas.info/download/europe-and-central-asia)

* GUI-Konzept (Diagram/JSXGraph, ect..)

* Benutzer-eingabe

## KW 18-19

### Aktuellen Stand
(Vorlag zur Ausfüllung)

### Feedback vom Auftraggeber
(Vorlag zur Ausfüllung)

## Ziel

* Vite einstellen für deploy von sunposition.html
* HTML; CSS Tailwind  lernen
* JSXGraph
* Zeiterfassung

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
npm --version; node --version
# output in Terminal: 10.9.2 v22.14.0
```
3. Initialisieren Sie diesen Ordner (`sunray`) mit:

```shell
npm init
```
4. Konfigurieren Sie das Build-System (=Bundler) [vite](https://vite.dev/guide/#manual-installation) in `package.json`,
   dass es einem Paar von Dateien `src/index.{html|js}` mit einfachem Inhalt bündelt und in Order `dist` ablegt.
5. Führen Sie ein Deployment der neuen Webseite aus und überprüfen Sie das Ergebnis.
6. Adoptieren Sie die beiden folgenden Dateien in TypeScript mit Typisierung in Parameter jeweiliger Funktionen: 
  * `sunposition.js` (→ `index.ts`)
  * `jpl.js` (→ `jpl.ts`)
  
Überprüfen Sie, ob die vite noch funktioniert, sonst konfigurieren Sie vite damit es mit TypeScript auch funktioniert.

