# Sprints
(umgekehrt chronologisch zu führen)

## KW 35-38

### Aktuellen Stand
* vue integriert
* Dokumentation geschrieben
* Test Coverage erhöht
* Projekt vorgestellt

### Feedback vom Auftraggeber

### Zielsetzung
* Projekt abgeschlossen

## KW 28-35

### Aktuellen Stand
* Unit-Tests angepasst und erweitert.
* drawEnergyChart-Methode aktualisiert.
* Balkendiagramm in Sun-Energie verbessert.
* Fetch-Optimierung für Energie-Daten umgesetzt.
* Hintergrund-Sound standardmäßig deaktiviert.

### Feedback vom Auftraggeber

* Darstellung von Balken Diagram in Sun Energie verbessert (wissenschaftliche Qualität)
* Das fetch von Energie-Daten verbessert (Weniger fetch, mehr payload pro fetch) 
* Darstellung der XY-Koordinate in Sun Position beim Mouse Hover entfernen
* Sound im Hintergrund per Default ausschalten, opt-in einschalten
* Die Erweiterung von Unit-Test finde ich gut.
* Das Konzept von auto-Deploy ist auch robust (gut umgesetzt).

### Zielsetzung
* vue integrieren
* Dokumentation schreiben
* Test Coverage erhöhen
* Code Refactoring


## KW 26-28

### Aktuellen Stand
*  Refactoring der Datenverarbeitung und Visualisierung abgeschlossen
*  JSXGraph-Funktionen erweitert

### Feedback vom Auftraggeber
* Vite Build funktioniert noch nicht, jedoch der Grund und eine Lösung sind gefunden.
* Die Hauptseite `index.html` kann man besser mit CSS gestalten als mit JS. 
  (Sowohl Link und Hover-Effects(= Mouse Enter) kann man mit CSS realisieren)
* Energie API funktioniert noch nicht

### Zielsetzung

* Bugfix von Vite Build
* Energie API finalisieren
* Dokument
* Branches in Repo klar definieren: 
  * `master` = ready to deploy
  * `sprints` = Sprint Feedback, wird id.R von Auftragsgeber genutzt um Sprints zu aktualisieren, entkoppeln von Entwicklungsschritten. 
* Design der Subseite an dem Theme anpassen
* Mobile Ansicht optimieren


## KW 24-26

### Aktuellen Stand
* API für Sonnenstrahlungsenergie integriert
* Responsive Design verbessert
* Multi-Page-App-Struktur implementiert
* optimierte Skalar-Markierungen
 
### Feedback vom Auftraggeber
* Vite Build funktioniert nicht richtig. (Konfiguration von Projekt-Root anpassen, sieht Deploy in markov)
* Refactory um die starke Kupplung von Daten Herunterladen und Daten Visualisierung zu trennen.
  (Funktionen parametrisieren)
* Die Möglichkeiten von JSXGraph ausschöpfen. (chart, Metapostcurve)

### Zielsetzung
* Bugfix Vite-Build
* Refactoring der Datenverarbeitung und Visualisierung
* JSXgraph Funktionen erweitern
* vue integrieren

## KW 22-24

### Aktuellen Stand

### Feedback vom Auftraggeber

* Aufträge vom letzten Sprint erfüllt.
* Die optische Gestaltung ist ansprechend und funktional.
* Die Skalar-Markierung (=Co-zentrierten Kreise) sollen mit der Projektion-Method übereinstimmt sein.

### Zielsetzung
* Überarbeitung der Skalar-Markierungen zur optimalen Anpassung an die verwendete Projektionsmethode
* Verbesserung des responsiven Designs für eine optimale Darstellung auf unterschiedlichen Gerätegrößen
* Integration einer API zur Abfrage und grafischen Darstellung der Sonnenenergie in Watt pro Quadratmeter und Zeitperiode
* Umsetzung einer Multi-Page-App mit klarer Seitenstruktur, z.B.:
  * Startseite mit Auswahl zwischen Sonnenpositions- und Sonnenenergie-Berechnung
  * Seite zur Sonnenpositionsbestimmung mit Eingabe von Koordinaten und Zeitintervall
  * Seite zur Berechnung der Sonnenstrahlungsenergie mit Eingabe von Koordinaten, Zeitintervall

## KW 20-22

### Aktuellen Stand
* Vitest + Test coverage
* API Zugriff Nasa
* Erkennung der Location des Benutzers mittels API
* Erweitere Nutzereingabe
* Graphische Darstellung der Daten mittels JSXGraph

### Feedback vom Auftraggeber

1. Zum JSX: 
   * CSS-Datei von JSX kann man auch von `node_modules` importieren, dann muss man keine link zum CSS von externen Server in HTML verweisen.
   * Einige Algorithmen zum Thema Curve Interpolation: Hobby Curve, Spiro Curve (zum Weiterlesen) 
2. Zum UI: Nutzen Sie die verfügbare Fläche sinnvoll, damit der Benutzer wichtige/richtige Information an der richtigen Stelle finden.   
   (Prinzip Don't make me think; me = User)
3. Zum API für Sonnenstrahl-Energie: Recherchieren Sie die API, welche Werte sie liefert. Wir wollen die Energie in Form von Watt/Quadratmeter/(Zeit-Periode) visualisieren.
   (Einfache) fachliche Literatur dazu: https://www.energieatlas-bw.de/hilfe/energieatlas-lexikon/-/asset_publisher/xfug/content/egal?p_r_p_assetEntryId=209895&q=
   (Erster Absatz)
4. Allgemeine: Modularisierung, Aufgabe analysieren.


### Zielsetzung

* Test driven development praktizieren (= Unittest während der Entwicklung schreiben, nicht nachher)
* Repository aufräumen, alle Source Code in jegliche Form in Unterordner `src` platzieren.
  Setzt `root: 'src'` in vite.config.js
* Overlay überarbeiten – Anpassung an verschiedene Gerätegrößen (responsive Design)
* JavaScript-Code aufräumen – Entflechten, strukturieren und modularer gestalten
* Vitest-Test-coverage erweitern – Verbesserung der Codequalität durch mehr Tests
* API-Abfragen optimieren – Zeitraum-basierte Datenabfrage und grafische Darstellung integrieren
 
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

## KW 10-20

### Aktuellen Stand

### Feedback vom Auftraggeber

### Zielsetzung

* Untersuchung die Möglichkeit, mit cloudflare einen HTTPS-Proxy kostenlos zu treiben
  [cloudflare-cors-anywhere](https://github.com/Zibri/cloudflare-cors-anywhere)
* Untersuchen unterschiedlichen Datenquellen von Sonnen-Energie, u.a.
  * [Copernicus](https://cds.climate.copernicus.eu/datasets/reanalysis-era5-land?tab=download)
  * [PHOTOVOLTAIC GEOGRAPHICAL INFORMATION SYSTEM](https://re.jrc.ec.europa.eu/pvg_tools/en/)
  * [The Joint Research Centre: EU Science Hub](https://joint-research-centre.ec.europa.eu/photovoltaic-geographical-information-system-pvgis/pvgis-data-download/nsrdb-solar-radiation_en)
  * [Global Solar Atlas](https://globalsolaratlas.info/download/europe-and-central-asia)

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

