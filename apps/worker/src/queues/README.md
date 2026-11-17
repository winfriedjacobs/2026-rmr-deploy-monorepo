# Worker-Queue-Demo für RMR-PDF-Reports erzeugen

## Queue 1:
- "update-all-pdfs"
- payload: 
  - updatetyp: "recreate-all" or "add-missing"
  - messtyp: "DMS" or "SDM"
  
- wird mit nur einem Worker ausgeführt, also nacheinander
- liest die Messstellen mit Messungen als Batch aus
  - 1 Messstelle mit allen dazugehörigen Messungen
  - timeout nach jedem Batch --> NEIN (oder per parameter steuern)
  - Ziel:
  - wenn "recreate-all":
      - es werden alle Messstellen (koplette Verzeichnisse) gelöscht, für die es keine Messstellen in der Datenbank mehr gibt
        - ebenso Redis-Cache!
      - es werden bei jeder Messtelle alle alten PDFs gelöscht und für alle Messungen neue PDFs erzeugt
        - ebenso Redis-Cache!
      - wird delegiert an "update-pdfs-for-messstelle", also die oben beschriebenen Schritte passieren jeweils pro Messstelle
    - wenn "add-missing-all":
      - es werden bei jeder Messtelle fehlende PDFs erzeugt und alle Redis-Cache-Einträge für diese Messstelle aktualisiert
      - wird delegiert an "add-missing-pdf-for-messstelle"
  - dies alles wird aber nicht direkt ausgeführt, sondern per Job delegiert in die "create-pdf"-Queue
    - und zwar mit der Priority "0" = geringe Priorität
    - (kein Timeout, denn das würde auch die Jobs mit hoher Priorität blockieren)
    - 

# Queue 2:
- "update-pdfs-for-messstelle"
- braucht nur mit einem Worker ausgeführt werden, weil es eher selten interaktiv aufgerufen wird (sondern wohl nur von Queue1)
- niedrige priority = 0 ist default
  - wenn cron-job z.B. nachts
- hohe priority > 0, = 100000 - Sekunden von heute (ältere haben höhere Priorität)
  - kann man als Parameter übergeben, wenn "interaktiv/live" (--> "add-missing")
- payload: 
  - updatetyp: "recreate-all" or "add-missing"
    - TODO: aufteilen ist "delete-all" (für Messstelle) und  
  - messtyp: "DMS" or "SDM"
  - messstelle
  
- löscht Redis-Cache für diese Messstelle, löscht alle PDFs dieser Messstelle, liest alle Messungen der Messstelle aus und schreibt sie neu

- Steps
  a) [x] check ob Redis-Cache positiv ist für alle Messungen dieser Messstelle 
  b) check ob Pdf-Datei existiert
  c) ggfls. Pdf-Datei erzeugen:
      - Daten aus DB auslesen, etc (entsprechend dem createPdfs-Job)
- Anmerkung: man kann nicht bis auf einzelne Messung herunterbrechen, weil jede Messung ihren Vorgänger braucht für den Pdf-Report

# Queue 3:
- "add-pdf-for-messung-if-not-exists"
- kann mit mehreren Workern ausgeführt werden (mehrere Prozesse?)
- hohe priority > 0, = 100000 - Sekunden von heute (ältere haben höhere Priorität)
  - weil immer nur "interaktiv/live" benutzt wird (sonst gibt es wohl keinen Use-Case)
- payload: 
  - messtyp: "DMS" or "SDM"
  - messung: MessungPair
- an Redis-Cache denken, obwohl hier nicht so wichtig, weil der Job bei nur einer Messung 
  ausreichend schnell ist für User Experience

# Queue 4:
- "response-pdf-created-for-messstelle"
- payload:
  - Key:string MessungPair als key: 
    - wie "DMS_" plus Dateiname aber ohne Dateiendung
- bedeutet: PDF wurde erzeugt und in Redis-Cache gespeichert
