# 1. Web Security

**Übungsblatt 1**
**Hackerpraktikum**
**FAU Erlangen-Nürnberg, Lehrstuhl für Informatik 1**

**Wichtige Informationen:** Die bei uns gehosteten Remote-Instanzen der Services werden zu jeder vollen Stunde zurückgesetzt. Dadurch kommt es dann zu kurzen Ausfallzeiten und alle Daten (z.B. erstellte Accounts) werden dabei gelöscht! Arbeiten Sie deswegen - wenn vorhanden - vorrangig mit den bereitgestellten **lokalen Docker-Instanzen**. Eine Anleitung für das Starten von Containern und dem Arbeiten mit Docker finden Sie unter den Dateien von Aufgabe 4 (Bank).

---

## Service Fingerprinting (Aufgabe 1)

**(4 P.)**

Im Folgenden entwickeln Sie Programme um **HTTP** und **FTP** Dienste automatisch zu erkennen. Beachten Sie, dass die von Ihnen erstellten Tools **ohne die Verwendung von `nmap`** auskommen müssen.

Entwickeln Sie dazu zwei Programme, die jeweils die folgenden Aufgabenstellungen erfüllen. Jedes Programm sollte als ersten und einzigen Parameter die **IP-Adresse** des Zielsystems übergeben bekommen.

### 1. HTTP Daemons

**(2 P.)**

Auf Host `131.188.31.80` laufen **5 verschiedene HTTP-Daemons** auf X verschiedenen Ports. Um welche Ports und Daemons (wenn möglich mit Versionsnummer) handelt es sich?

### 2. FTP Server

**(2 P.)**

Auf Host `131.188.31.80` laufen zusätzlich **4 FTP Server**.

- **Ports:** `210`, `2100`, `2121`, `21000`
- **Daemons:** `vs-ftpd`, `pro-ftpd`, `py-ftpd`, `pure-ftpd`

Welcher Daemon lauscht hinter welchem Port? Untersuchen Sie die genannten FTP-Daemons dazu nach Eigenheiten ihrer Implementierung.

---

## Social Network (Aufgabe 2)

**(6 P.)**

In den tiefen des Internets stoßen Sie auf ein seltsames soziales Netzwerk namens **Catstagram**. Dabei handelt es sich um eine auf Django (Python) basierende Webapplikation, welche Sie lokal mithilfe der bereitgestellten Docker-Images starten können und unter `https://131.188.31.83:4000/` erreichbar ist.

Die benötigten Docker-Images finden finden Sie unter:
`https://fauil-nextcloud.informatik.uni-erlangen.de/s/7kYzeaKf7Dwr6W3`

### 1. SQL Injection

**(0.5 P.)**

Loggen Sie sich als **Hanni Ball** ein.

- **Tipp:** Das Datenbank-Layout liegt in der ZIP Datei unter `snippets/dblayout`.

### 2. Improper Authentication

**(0.5 P.)**

Lesen Sie die Inbox und Outbox von **N. O'Brian** aus. Verwenden Sie dafür die Schwachstelle im angegebenen Codeauszug. Auslesen der Daten direkt aus der Datenbank oder mittels SQL Injection gibt keine Punkte.

- **Tipp:** Die kritischen Code-Auszüge liegen in der ZIP Datei unter `snippets/messages`.

### 3. Unrestricted File Upload

**(1 P.)**

Führen Sie auf dem Server beliege Shell-Befehle als Benutzer `www-data` aus, indem Sie eine Browser-basierte **PHP-Shell** platzieren. Schreiben Sie die PHP-Shell selbst.

- **Hinweis:** Die PHP-Shell sollte mindestens ein Ein- und Ausgabefeld enthalten.

### 4. Cross-Site Scripting

**(1.5 P.)**

In der Applikation befinden sich mehrere **XSS Schwachstellen**. Finden Sie mindestens drei XSS Schwachstellen von mindestens zwei verschiedenen Arten und entwickeln Sie Exploits, mit deren Hilfe Sie **Cookies** Ihres Opfers stehlen können. Nutzen Sie anschließend die so erhaltene **Session-ID** und nehmen Sie die Identität Ihres Opfers an (hier reicht ein Ansatz, bzw. eine Beschreibung). Beschreiben Sie außerdem um welche Art es sich jeweils handelt mit einer kurzen Begründung.

### 5. Cross-Site Request Forgery

**(0.5 P.)**

Bauen Sie eine eigene Website, die scheinbar gutartig ist aber im Hintergrund per JavaScript das Formular zum Versenden einer Nachricht abschickt. Schicken Sie im Namen des angemeldeten Benutzers eine Nachricht an den Benutzer **Hanni Ball**.

- **Hinweis:** Ihre Lösung müss nicht in allen Browsern funktionieren. Geben Sie deshalb an mit welchen Browser Sie Ihren Angriff getestet haben und ob Sie dabei Einstellungen anpassen mussten. Nutzen Sie am besten **Chromium** oder **Firefox**. Bei Firefox müssen Sie ggf. in den "Enhanced Tracking Protection" Einstellungen den Cookie Schutz deaktivieren.

### 6. XSS Worm

**(2 P.)**

**Testen Sie diese Aufgabe nur lokal in Ihren eigenen Docker Containern!**
Schreiben Sie einen **XSS Wurm**, den Sie in das Gästebuch eines Users kopieren können und der sich automatisch ausbreitet. Jeder Besucher eines infizierten Gästebuchs soll automatisch sein eigenes sowie die Gästebücher seiner Freunde infizieren.

---

## Padding Oracle Attack (Aufgabe 3)

**(4 P.)**

Unter `http://131.188.31.83:5000` erreichen Sie eine Webseite, auf der Sie sich registrieren und eine geheime Nachricht abspeichern können. Durch Ihre Expertise im Web-Security Bereich fällt Ihnen auf, dass für die Benutzer feste Authentifizierungs-Cookies verwendet werden und es ist Ihnen gelungen den Cookie eines Benutzers abzufangen. Da dieser sich allerdings bereits ausgeloggt hat, reicht es nicht den Cookie manuell zu setzen um an seine Nachricht zu kommen. Bei genauerer Analyse der Cookies fällt Ihnen auf, dass es sich um einen im **CBC-Modus** verschlüsselten Text handeln könnte.

### 1. Blockgrösse

**(0.5 P.)**

Nutzen Sie die Möglichkeit einen eigenen Benutzer zu erstellen um die verwendete Blockgrösse der Verschlüsselungsfunktion zu bestimmen.

### 2. Padding Oracle

**(0.5 P.)**

Finden Sie nun das **Padding-Oracle** auf der Webseite indem Sie modifizierte Cookie Werte an den Server schicken.

### 3. Decryption (Part 1)

**(1 P.)**

Nutzen Sie den Paddding Oracle Angriff um Teile des abgefangenen Cookies zu entschlüsseln. Entwickeln Sie hierfür Ihr eigenes Skript. Warum können Sie nicht die gesamte Nachricht entschlüsseln?

### 4. Schema Bestimmung

**(0.5 P.)**

Nutzen Sie im Anschluss Ihr Skript um mit eigens erstellten Benutzern das Schema der im Cookie enthaltenen verschlüsselten Klartextnachricht zu bestimmen. Gehen Sie davon aus, dass Passwort und Benutzername vollständig darin enthalten sind.

### 5. Full Exploit

**(1.5 P.)**

Gehen Sie nun davon aus, dass der Server einen festen **IV** für alle Benutzer verwendet. Finden Sie eine Möglichkeit mithilfe des Padding Oracles den verwendeten IV zu bestimmen. Entschlüsseln Sie damit den Rest des abgefangenen Cookies und nutzen Sie Ihr Wissen um sich als dieser Nutzer anzumelden und seine geheime Nachricht auszulesen.

**Wichtig:** Das angeben der korrekten Nachricht gibt noch keine Punkte, nur ein funktionierender Exploit mit Dokumentation wird bewertet!

- **Tipp:** Verwenden Sie für das Manipulieren und Analysieren von Cookies am besten die `requests` Bibliothek von python.
- **Tipp:** Die Entschlüsselung mittels Padding Oracle kann einige Minuten in Anspruch nehmen. Indem Sie auf korrektes Padding prüfen, können Sie bereits bei den ersten entschlüsselten Bytes kontrollieren ob Ihr exploit funktioniert.

Der Wert des abgehörten Cookies lautet:
`db5574bed1a26155d0edc4af069bfb807805a6098ee67b403cf2822cc452431a`

---

## Bank (Aufgabe 4)

**(6 P.)**

Nun sollen sich Ihre Mühen auch endlich finanziell lohnen, darum habe Sie sich als nächstes Ziel eine Bank-Webseite ausgesucht. Nutzen Sie die bereitgestellten Docker-Images um das Bank-Portal "**TheWholeBank**" lokal zu hosten, eine Remote-Instanz erreichen Sie unter `http://131.188.31.83:7777`.

Finden Sie mindestens **4 Schwachstellen** im Source-Code und zeigen Sie durch einen Exploit wie Sie diese jeweils ausnutzen. Schlagen Sie außerdem Patches vor um die Lücken zu schließen. Sehen Sie sich bitte `man patch` an, um Ihre patch Dateien zu erstellen. Verwenden Sie die `requests` Bibliothek von python für Ihre Exploits. Machen Sie sich mit `docker` vertraut, um Ihre Patches und Exploits zu testen.

Die Aufgabe ist angelehnt an ein typisches **Attack/Defense Capture-the-Flag-Setup**, bei dem verschiedene Teams sich gegenseitig Flaggen (geheime String-Tokens) durch das Ausnutzen von Schwachstellen stehlen. In unserem Übungssetup geht es nur darum Schwachstellen in Ihrer lokalen Instanz zu finden, auszunutzen und zu patchen. Als Referenz können Sie Ihre Exploits auch gegen unseren Server laufen lassen.

Das Ziel dieser Aufgabe ist somit das Stehlen von Informationen. Dafür befindet sich im Account des `support` Users eine Transaktion mit der Nachricht **"You Found The Secret!"**. Alle Ihre Exploits müssen in der Lage sein diese Nachricht auszulesen **ohne bekannte Zugangsdaten des support Users oder der Datenbank zu verwenden** und Sie dürfen das System innerhalb der Docker Instanz nicht verändern! Es geht also in der Aufgabe darum mit verschiedenen Schwachstellen an die selbe Information zu kommen.

Ihre abgegebenen Exploits werden wir gegen unser ungepatchtes System anwenden. Ihre abgegebenen Patches werden wir auf unser ungepatchtes System anwenden und unsere Exploits laufen lassen.

Die benötigten Docker-Images finden Sie unter:
`https://fauil-nextcloud.informatik.uni-erlangen.de/s/XFyjic45bzzCRBo`

- **Hinweis:** Finde Sie heraus, wo überall in der Anwendung Transaktionsdaten (und somit die geheime Information) gespeichert werden. Sie müssen die Information nicht unbedingt aus dem Web-Interface auslesen!
- **Hinweis:** Konzentrieren Sie sich bei den Schwachstellen auf Programmierfehler. Dafür sollten Sie den Source-Code der Web-Anwendung, den Sie in Ihrer Docker Instanz finden, analysieren. Für Analyse-Zwecke können Sie sich auch als `support` User anmelden. Das Passwort finden Sie in den Kommentaren der Datenbank-Konfiguration im `/opt` Verzeichnis. Ihre Exploits müssen natürlich ohne Wissen über das Passwort funktionieren!
- **Hinweis:** Ignorieren Sie bei dieser Aufgabe Mögliche XSS Angriffe. Sie können nicht davon ausgehen, dass Ihr hinterlegtes Skript durch einen anderen Nutzer ausgeführt wird. Suchen Sie stattdessen nur Schwachstellen, die Ihnen direkten Zugriff auf die gespeicherte Information verschaffen.

# 2. System Security

**Übungsblatt 2**
**Hackerpraktikum**
**FAU Erlangen-Nürnberg, Lehrstuhl für Informatik 1**

---

## Privilege Escalation #1

**(2 P.)**

Lade Sie sich das Docker Image von `https://faui1-nextcloud.informatik.uni-erlangen.de/s/WM4rzj4c9wXrGZY` herunter und starten Sie den Container. Loggen Sie sich nun per SSH (`ssh://localhost:1337`) mit den Zugangsdaten `hackpra:hackpra` auf dem System ein. Im Verzeichnis `/usr/local/bin/` finden Sie das Programm ping, das eine Schwachstelle enthält. Der zugehörige Quellcode befindet sich im Verzeichnis `/usr/local/src/`.

### 1. Privilege Escalation

**(1 P.)**

Verschaffen Sie sich mithilfe der Schwachstelle root-Rechte auf dem System.

### 2. Patch erstellen

**(1 P.)**

Erstellen Sie einen Patch mittels `diff(1)`, der die Sicherheitslücke schließt ohne dabei an Funktionalität zu verlieren.

## Sandbox #2

**(4 P.)**

1. Schreiben Sie eine LD_PRELOAD-basierte Sandbox, die es Ihnen erlaubt ein unbekanntes Pro-
   gramm in einer (vermeintlich) sichereren Umgebung zu starten, indem Sie entsprechende
   Bibliotheks-Aufrufe überschreibt. Ihre Sandbox soll verhindern, dass kritische Systemda-
   teien, ausgelesen bzw. manipuliert werden können. Die Konfiguration der Sandbox (und
   damit der Zugriff des in der Sandbox ausgeführten Programms auf entsprechende Dateien)
   soll dabei über White- sowie Blacklists (jeweils eine zum Lesen und Schreiben) geregelt
   werden. Dies könnte zum einen durch direkte Modifikation der Listen durch den Betreiber
   der Sandbox bewerkstelligt werden. Alternativ könnte die Sandbox den Betreiber beim Öff-
   nen einer Datei, welche bisher nicht in einer der jeweiligen Listen vermerkt ist, dynamisch
   danach befragen, ob die zu öffnende Datei fortan in einer der Listen inkludiert werden soll.
   Beispiel:

```bash
$ cat / etc / passwd
root : x :0:0: root :/ root :/ bin / bash
daemon : x :1:1: daemon :/ usr / sbin :/ usr / sbin / nologin
< stripped >
$ cat blacklist_read . txt
/ etc / passwd
$ export LD_PRELOAD = sandbox . so
$ cat / etc / passwd
Sandbox : Permission denied !
```

Ihr Sandbox muss dabei die folgenden Fälle abdecken:
Lesende Dateioperationen:

```bash
$ cat $FILE
$ head $FILE
$ tail $FILE
$ more $FILE
$ grep ’ .* ’ $FILE
```

Schreibende Dateioperationen:

```bash
bash -c ’ echo " Content " > $FILE ’
cp $EXAMPLE_SOURCE $FILE
dd if = $EXAMPLE_SOURCE of = $FILE
nano $FILE
vim $FILE
```

**(3 P.)**

2. Eine LD_PRELOAD basierte Sandbox ist unsicher, da man relativ einfach aus ihr ausbrechen
   kann. Nennen Sie zwei Möglichkeiten, um dies zu erreichen. **(1 P.)**

## Backdoor #3

**(4 P.)**

In dieser Aufgabe erstellen Sie eine User-Mode Backdoor, die folgende Anforderungen erfüllt:

1. Erlaubt den entfernten Zugriff mit root-Rechten.
   Hinweis: Sie dürfen davon ausgehen, dass Sie als Angreifer zuvor durch einen Exploit bereits root-Rechte
   erlangt haben und diese nun durch die Backdoor dauerhaft sicherstellen wollen.
2. Kommuniziert über das ICMP-Protokoll.**(1 P.)**
3. Ist so konzipiert, dass Sie nur von Ihnen verwendet werden kann.**(1 P.)**
4. Ist auch nach einem Neustart noch funktionsfähig.**(1 P.)**
5. Verbindet sich zum Angreifer über eine Reverse Shell.**(1 P.)**

Ferner entwickeln Sie ein Programm/Skript, das die Kommunikation mit der Backdoor regelt
und bei Ausführung eine root-Shell auf dem infiltrierten System öffnet.
Hinweis: Verzichten Sie auf die Installation zusätzlicher Bibliotheken auf dem Opfersystem. Sie dürfen den
Quellcode aus Aufgabe 1 als Vorlage verwenden.

## Rootkit (Aufgabe 4)

**(11 P.)**

Schreiben Sie ein Kernel-Mode Rootkit, das so konfiguriert werden kann, dass es sich selbst, Nutzer, sowie Dateien, Prozesse und Netzwerkverbindungen beliebiger Programme versteckt. Das Rootkit soll einen Neustart überleben und sich sowie die zu versteckenden Daten durch entsprechende Konfiguration vor bestimmten User-Mode-Programmen verstecken. Die Konfiguration des Rootkits soll dabei dynamisch mit Hilfe eines separaten Kommunikationsprogramms (`configure`) erfolgen.

**Wichtige Hinweise:**

- Aktuelle Kernelversionen verhindern das Patchen der Syscall Table!
- Das Rootkit muss unter Ubuntu 22.04.3 mit Kernel 6.2.0-26 lauffähig sein (`uname -r`).
  https://old-releases.ubuntu.com/releases/22.04.3/ubuntu-22.04.3-desktop-amd64.iso
- Bei der Installation in einer VM darf keine Internetverbindung vorhanden sein.
- Abgaben die unter einer aktuellen Kernelversion laufen bekommen einen Bonuspunkt!
- Sie dürfen davon ausgehen, dass Sie als Angreifer bereits root-Rechte auf dem zu infizierenden System erlangt haben.
- Die Wahl der Programmiersprache für das Konfigurationsprogramm steht Ihnen frei, insofern sie in unserer Whitelist erlaubter Sprachen enthalten ist.

Gehen Sie schrittweise wie folgt vor:

### 1. Einfaches Kernel Modul

**(1 P.)**

Schreiben Sie zunächst ein einfaches LKM, welches Sie beim Laden begrüßt bzw. beim Entladen verabschiedet.

**Beispiel:**

```bash
# insmod rootkit . ko ; dmesg
[17586.562658] Rootkit : Hello Rootkit !
# rmmod rootkit . ko ; dmesg
[33785.794695] Rootkit : Goodbye Rootkit !
```

### 2. Persistenz nach Neustart

**(1 P.)**

Sorgen Sie dafür, dass ihr LKM einen Systemneustart überlebt. Dafür soll Ihr Modul automatisch (also ohne manuelles Zutun) bei jedem Systemstart neu geladen werden.

### 3. Configure Programm

**(1 P.)**

Schreiben Sie ein Programm `configure`, welches in den nachfolgenden Aufgaben die Kommunikation mit dem Rootkit aus dem Userspace ermöglicht.

### 4. Modul verstecken

**(1 P.)**

Erweitern Sie Ihr Rootkit, sodass das LKM keine Spuren in den virtuellen Dateisystemen `/proc` und `/sys` hinterlässt. Dies sollte dazu führen, dass auch das Programm `lsmod(8)` keine Ausgaben mehr produziert, die auf die Existenz Ihrer Rootkits hindeuten.

**Syntax:**

```
./configure hidemodule
./configure showmodule
```

**Beispiel:**

```bash
# insmod rootkit.ko
$ lsmod
Module                 Size    Used by
binfmt_misc           24576    1
rootkit                1337    0
<...>

# ./configure hidemodule
$ lsmod
Module                 Size    Used by
binfmt_misc           24576    1
<...>

# ./configure showmodule
$ lsmod
Module                 Size    Used by
binfmt_misc           24576    1
rootkit                1337    0
<...>
```

### 5. Kprobes für Syscall-Tabelle

**(1 P.)**

Implementieren Sie einen auf Kprobes basierenden Mechanismus zur Auffindung der System Call Table. Orientieren Sie sich dabei am Vorgehen, welches in der Besprechung angedeutet wurde (siehe Foliensatz). Testen Sie Ihre bisherige Implementierung, indem Sie vorübergehend den `kill` System Call hooken, sodass bei dessen Aufruf eine bestimmte Nachricht in den Ringpuffer des Kernels geschrieben wird.

**Beispiel:**

```bash
# insmod rootkit . ko
# kill 42; dmesg
[33785.794695] Rootkit : kill hooked ! Now invoking original kill
system call handler ...
```

**Hinweis:** Das Patchen des kill System Calls soll Ihnen nur vorübergehend zum Debuggen Ihrer Imple-
mentierung dienen. Im fertigen Rootkit sollte dieser System Call nur dann gehookt werden, wenn es der
weiteren Aufgabenstellung dienlich ist.

**Referenz:** https://www.kernel.org/doc/html/latest/trace/kprobes.html

### 6. Syscall Hooking für versteckte Dateien, Prozesse, Nutzer und Ports

**(7 P.)**

Nutzen Sie abschließend die in der vorherigen Teilaufgabe implementierte Methode des System Call Table Hookings, um die Funktionalität Ihres Rootkits folgendermaßen zu erweitern:

**Hinweis:** Das alleinige Hooken des `write(2)` System Calls in Verbindung mit Pattern Matching ist auf Grund damit einhergehender Performanceeinbußen zur Lösung der Aufgabe unzureichend. Sie können `strace(1)` verwenden, um herauszufinden, welche Systemaufrufe ein bestimmtes Program nutzt.

#### 6.1. Dateien vor `ls(1)` verstecken

**(2 P.)**

Das Rootkit versteckt spezifizierte Dateien vor dem Programm `ls(1)`. Auf diese Weise soll außerdem automatisch die im Dateisystem abgelegte Moduldatei des LKM versteckt werden, nachdem das Rootkit den Ladevorgang abgeschlossen hat (hier: `rootkit.ko`).

**Syntax:**

```bash
./configure hidefile <Absoluter Dateipfad>
./configure showfile <Absoluter Dateipfad>
```

**Beispiel:**

```bash
$ ls
donthideme.txt hideme.txt
# insmod rootkit.ko
# ./configure hidefile $(pwd)/hideme.txt
$ ls
donthideme.txt
# ./configure showfile $(pwd)/hideme.txt
$ ls
donthideme.txt hideme.txt
```

#### 6.2. Prozesse vor `ps(1)` verstecken

**(2 P.)**

Das Rootkit versteckt spezifizierte Prozesse vor dem Programm `ps(1)`.

**Syntax:**

```bash
./configure hidepid <PID>
./configure showpid <PID>
```

**Beispiel:**

```bash
$ ps
PID    TTY      TIME     CMD
3989   pts/0    00:00:00 bash
153034 pts/0    00:00:00 ps
42     pts/0    00:00:00 evil
# ./configure hidepid 42
$ ps
PID    TTY      TIME     CMD
3989   pts/0    00:00:00 bash
153034 pts/0    00:00:00 ps
# ./configure showpid 42
$ ps
PID    TTY      TIME     CMD
3989   pts/0    00:00:00 bash
153034 pts/0    00:00:00 ps
42     pts/0    00:00:00 evil
```

#### 6.3. Nutzer vor `lastlog(1)` verstecken

**(2 P.)**

Das Rootkit versteckt spezifizierte Nutzer vor dem Programm `lastlog(1)`.

**Hinweis:** Versteckte Nutzer sollen weiterhin funktionsfähig bleiben.

**Syntax:**

```bash
./configure hideuser <Nutzername>
./configure showuser <Nutzername>
```

**Beispiel:**

```bash
$ lastlog
root    tty3    Sun Nov 27 18:23:42 +0130 2022
neo     tty3    Mon Nov 28 16:29:24 +0130 2022
# ./configure hideuser neo
$ lastlog
root    tty3    Sun Nov 27 18:23:42 +0130 2022
# ./configure showuser neo
$ lastlog
root    tty3    Sun Nov 27 18:23:42 +0130 2022
neo     tty3    Mon Nov 28 16:29:24 +0130 2022
```

#### 6.4. Netzwerkverbindungen vor `netstat(1)` verstecken

**(1 P.)**

Das Rootkit versteckt spezifizierte Netzwerkverbindungen der Protokolle `tcp` und `udp` (tcp6 und udp6 können ignoriert werden) vor dem Programm `netstat(1)`. Netzwerkverbindungen sind dabei entweder als Quell- oder Zielport aufzufassen (Porttyp `sport` bzw. `dport`).

**Syntax:**

```bash
./configure hideport <Protokoll> <Porttyp> <Port>
./configure showport <Protokoll> <Porttyp> <Port>
```

**Beispiel:**

```bash
$ netstat -antu
Proto Recv-Q Send-Q Local Address       Foreign Address
tcp   0      0      127.0.0.1:631       0.0.0.0:*
udp   0      0      127.0.0.53:53       0.0.0.0:*
# ./configure hideport tcp sport 631
$ netstat -antu
Proto Recv-Q Send-Q Local Address       Foreign Address
udp   0      0      127.0.0.53:53       0.0.0.0:*
# ./configure showport tcp sport 631
$ netstat -antu
Proto Recv-Q Send-Q Local Address       Foreign Address
tcp   0      0      127.0.0.1:631       0.0.0.0:*
udp   0      0      127.0.0.53:53       0.0.0.0:*
```

///4096 Character Limit.

# 3. Network Security

**Übungsblatt 3**
**Hackerpraktikum**
**FAU Erlangen-Nürnberg, Lehrstuhl für Informatik 1**

---

## Service Fingerprinting (Aufgabe 1)

**(4 P.)**

Im Folgenden entwickeln Sie Programme um **HTTP** und **FTP** Dienste automatisch zu erkennen. Beachten Sie, dass die von Ihnen erstellten Tools **ohne die Verwendung von `nmap`** auskommen müssen.

Entwickeln Sie dazu zwei Programme, die jeweils die folgenden Aufgabenstellungen erfüllen. Jedes Programm sollte als ersten und einzigen Parameter die **IP-Adresse** des Zielsystems übergeben bekommen.

### 1. HTTP Daemons

**(2 P.)**

Auf Host `131.188.31.80` laufen **5 verschiedene HTTP-Daemons** auf X verschiedenen Ports. Um welche Ports und Daemons (wenn möglich mit Versionsnummer) handelt es sich?

### 2. FTP Server

**(2 P.)**

Auf Host `131.188.31.80` laufen zusätzlich **4 FTP Server**.

- **Ports:** `210`, `2100`, `2121`, `21000`
- **Daemons:** `vs-ftpd`, `pro-ftpd`, `py-ftpd`, `pure-ftpd`

Welcher Daemon lauscht hinter welchem Port? Untersuchen Sie die genannten FTP-Daemons dazu nach Eigenheiten ihrer Implementierung.

---

## Sniffing (Aufgabe 2)

**(5 P.)**

Auf Host `131.188.31.81` läuft ein **HTTP-Server** für den ein **SSL-verschlüsselter** Netzwerkmitschnitt existiert. Für die Implementierung der SSL-Bibliothek des Servers ist eine kritische Sicherheitslücke aufgetaucht.

- Identifizieren Sie die Sicherheitslücke und nutzen Sie diese aus um an den privaten Schlüssel des Servers zu gelangen.
- Entschlüsseln Sie mit dem Schlüssel den Mitschnitt des Netzwerkverkehrs.
- Suchen Sie im Netzwerkverkehr nach einer **Benutzername-Passwort-Kombination** für die Website `https://131.188.31.81/squirrelmail`.
- Loggen Sie sich auf `https://131.188.31.81/squirrelmail` ein und untersuchen Sie welche Emails verschickt bzw. empfangen wurden.
- Mit welcher Einstellung hätte verhindert werden können, dass aufgezeichnete **SSL-Verbindungen** beim Auftauchen einer Sicherheitslücke nachträglich entschlüsselt werden können?

**Hinweis:** In StudOn finden Sie den Mitschnitt der SSL-Verbindung. Zur Entschlüsselung des Mitschnitts können Sie Wireshark verwenden (Achtung! Version ≥ 2.2.0). Zur Ausnutzung der Sicherheitslücke auf dem Server schreiben Sie bitte ihr eigenes Programm – auch wenn es sich um eine bekannte Schwachstelle handeln sollte, zu der bereits Exploits existieren.

---

## Spoofing (Aufgabe 3)

**(6 P.)**

Ihr Angriffsziel ist Systemadministratorin und hat ein **Aktualisierungsskript** für ihr System erstellt (`update.sh.sec`). Sie befinden sich im gleichen Netzwerk und können ihre Maschine im Netzwerk ansprechen.

### 1. Debian-Paket Spoofing

**(3 P.)**

Bauen Sie ein eigenes **Debian-Paket** und ein Programm namens `debianspoof`, sodass bei der nächsten Ausführung des Update-Skriptes im Netzwerk ihr eigenes Paket installiert wird. Ihr Opfer sollte während der Ausführung ihrer Arbeit den Angriff nicht bemerken. Sie dürfen den **DNS-Verkehr** im Netzwerk nicht manipulieren.

### 2. Sudo Privilege Escalation

**(2 P.)**

Das Opfer benutzt oft `nmap` als **sudo-User**, um Netzwerkprobleme zu beheben. Nutzen Sie dieses Wissen aus, um die Datei `/root/hacked.txt` auf der Admin-Maschine zu erstellen.

### 3. Abwehrmaßnahmen

**(1 P.)**

Wie könnte der Angriff verhindert werden? Nennen Sie zwei Beispiele.

**Hinweis:** Es gibt keinen Test-Server für diese Aufgabe. Nutzen Sie zum Testen ihrer Lösung einen zweiten Rechner oder eine virtuelle Maschine im gleichen Netzwerk. Das Update-Skript finden Sie im StudOn.

---

## Denial of Service (Aufgabe 4)

**(5 P.)**

Schreiben Sie ein Programm, mit dem man messen kann, wie viele **SSL/TLS-Handshakes** ein Server maximal pro Zeiteinheit bewältigen kann. Testen Sie Ihr Programm gegen `https://131.188.31.82/`, aber nicht gegen Server außerhalb des VPNs.

**Hinweis:** Beachten Sie, dass das Ziel der Aufgabe ein **Denial of Service** ist, so dass sich keine weiteren Clients mehr verbinden können. Benutzen Sie dazu nicht **THC-SSL-DOS**. Arbeiten Sie mit einem steigenden Parallelisierungsgrad und stellen Sie in jedem Thread erst eine Verbindung her, bevor Sie die Handshakes parallel starten. Das Ziel der Aufgabe ist es nicht, den Systemload auf dem Webinterface in die Höhe zu treiben; dieser Wert dient Ihnen lediglich als Orientierung.

---

**Punkteverteilung:** 4 + 5 + 6 + 5 = **20 Punkte**

# 4. Digital Forensics

**Übungsblatt 4**
**Hackerpraktikum**
**FAU Erlangen-Nürnberg, Lehrstuhl für Informatik 1**

---

Letzte Nacht wurde überraschend Ihre Wohnung von der Polizei gestürmt. Ihre Rechner wurden beschlagnahmt und Sie landen vorerst in Untersuchungshaft. Ihnen wird vorgeworfen eine **Bank gehackt** zu haben, um sich finanziell zu bereichern. Bei der Analyse Ihrer PCs wurden außerdem Hinweise darauf gefunden, dass Sie:

- Nutzer eines sozialen Netzwerkes **ausspioniert** haben
- Netzwerktraffic **abgefangen** und **entschlüsselt** haben um sich Zugang zu privaten Daten zu verschaffen
- einen **Web-Service** mit einem **DoS Angriff** lahmgelegt haben
- **Schad- und Spähsoftware** entwickelt und verbreitet haben

Entsprechend werden Sie nach den Paragraphen **§202 a,b StGB** (Ausspähen und Abfangen von Daten), **§206 StGB** (Verletzung des Fernmeldegeheimnisses), **§303 a,b StGB** (Datenveränderung und Computersabotage) und **§317 StGB** (Störung von Telekommunikationsanlagen) angeklagt und es erwartet Sie eine Freiheitsstrafe von bis zu 10 Jahren.

Auch Ihre nicht überprüfbare Behauptung "es wäre ja nur für eine Lehrveranstaltung gewesen" konnte Sie nicht vor der Anklage bewahren. Allerdings schlägt Ihnen die Polizei einen Deal vor: Aufgrund Ihrer Kenntnisse im Bereich **IT-Sicherheit** sollen Sie sie bei einem schwierigen Fall unterstützen und im Gegenzug werden alle Anklagepunkte gegen Sie fallen gelassen. Ihre Aufgaben sind dabei die Folgenden:

---

## Rhino Hunt (Aufgabe 1)

**(4 P.)**

Die Polizei hat ein **Speicherabbild** einer Festplatte erstellt (`rhino_hunt.dd`), auf der illegales **rhinographisches Material** vermutet wird. Allerdings sind einige der Bilder wahrscheinlich "recht gut versteckt", darum sollen Sie diese Bilder extrahieren und das Beweismaterial sichern.

Finden Sie mithilfe von **forensischen Tools** und manueller Analyse mindestens **8 Nashornbilder**. Geben Sie zu jedem gefundenen Bild an, wie es versteckt wurde und mit welcher Methode Sie es sichern konnten.

---

## Image File Recovery (Aufgabe 2)

**(10 P.)**

Nachdem Sie - wie von der Polizei vermutet - belastendes Beweismaterial sichern konnten, wird nun gegen die verdächtige Person ermittelt. Unter den Beweisstücken befand sich ein **gelöschter USB-Stick**, auf dem Sie mittels **File-Carving** mehrere Bilder wiederherstellen konnten. Manche davon allerdings nur teilweise und einige weisen Beschädigungen auf. Ihre Aufgabe besteht nun darin, die Bilder wieder erkennbar zu machen, weil darauf wichtige Hinweise auf den Tathergang vermutet werden.

**Hinweis:** Es reicht, wenn man den Inhalt der Bilder erkennen kann. Sie müssen keine Farbfehler oder Artefakte reparieren!

### 1. EXIF

**(1 P.)**

Sehen Sie sich das kaputte Bild `chall1.jpg` genauer an. Finden Sie eine Möglichkeit, trotz der fehlenden Daten, den Inhalt zumindest erkennbar darzustellen. Bestimmen Sie außerdem das verwendete **Kamera Modell**, die genauen **Koordinaten** des Ortes, sowie die **Zeit** zu der das Bild erstellt wurde.

### 2. Header

**(2 P.)**

Bei den Bildern `header1.jpg` und `header2.jpg` sind anscheinend Daten vom Anfang der Files verloren gegangen. Stellen Sie die **Headerdaten** wieder her und machen Sie somit beide Bilder wieder anzeigbar.

**Hinweis:** Sollten die Bilder von derselben Kamera mit denselben Einstellungen erstellt worden sein, ist die Chance groß, dass die Header der Bilder untereinander kompatibel, also austauschbar sind!

### 3. Marker

**(1 P.)**

Beim Bild `markers.jpg` sind anscheinend zufällige Bytes kaputt gegangen, was zu **"marker errors"** innerhalb des Bildes führt. Dieses kann dadurch nicht mehr richtig angezeigt werden. Sie wissen natürlich, dass in den komprimierten Bilddaten die meisten `0xff` Bytes von einem Nullbyte terminiert werden müssen. Schreiben Sie ein kleines Skript, das die Markerfehler innerhalb des **SOS Segmentes** behebt, damit der Inhalt des Bildes wieder angezeigt werden kann.

### 4. Kombination

**(1 P.)**

Wenden Sie nun das bisher erworbene Wissen an, um auch `combination.jpg` wieder anzeigbar zu machen.

### 5. SOF0

**(2 P.)**

`message.jpg` scheint ein anderes Format zu haben als die vorherigen Bilder, darum führt ein einfaches Austauschen des Headers wohl nicht zum Ziel. Recherchieren Sie den Inhalt des **SOF0 Segments** und versuchen Sie die Fehler zu beheben um das Bild wieder anzuzeigen. Wie lauten nun die **Zugangsdaten** für den Server?

**Hinweis:** Um die korrekte Auflösung zu identifizieren, können Sie davon ausgehen, dass es sich um einen Screenshot von dem Smartphone handelt, mit dem die anderen Bilder geschossen wurden.

### 6. Steganographie

**(3 P.)**

Ihnen kam das einzelne **PNG** Bild die ganze Zeit schon verdächtig vor. Sie vermuten, dass in dem Bild mittels **Steganographie** ein anderes versteckt wurde. Schreiben Sie ein Skript, dass mit der **Least-Significant-Bit Methode** beliebige Daten in einer Bilddatei verstecken und wieder extrahieren kann und finden Sie damit das versteckte Bild. Sie können dafür die **Python Imaging Library (PIL)** Bibliothek von Python verwenden. Es soll mindestens möglich sein, Daten in PNGs zu verstecken und wieder aus PNGs zu extrahieren.

**Hinweis:** Gehen Sie davon aus, dass die Daten in der "normalen" Pixelreihenfolge abgelegt wurden und die Bytes des Payloads immer vom **Least-Significant-Bit** aufsteigend abgespeichert werden.

---

## Live Analysis (Aufgabe 3)

**(11 P.)**

Sie haben bisher sehr gute Arbeit geleistet und die Polizei ist mehr als zufrieden mit Ihnen. Durch die **Server-Zugangsdaten**, die Sie in den Bildern identifizieren konnten, müssen Sie allerdings noch eine letzte Aufgabe bearbeiten. Da vermutet wird, dass sich auf dem Server weitere wichtige Hinweise befinden, müssen Sie das System analysieren. Aufgrund der Möglichkeit von **verschlüsselten Daten** sollen Sie eine **Live-Analyse** vor Ort durchführen. Nachdem sich die Polizei Zugang zu den Räumlichkeiten des Servers verschafft hat, und alle Netzwerkverbindungen getrennt wurden, werden Sie nun beauftragt die laufende Maschine auf Spuren zu untersuchen.

In dieser Aufgabe hat jeder Student auf unserem Server eine eigene **VM**, die Sie selbst mit den erhaltenen Zugangsdaten starten können. Beim Ausführen des Startskriptes wird automatisch ein Snapshot mit dem initialen Zustand geladen. Auf diese VM können Sie sich dann mit derselben IP und dem vom Startskript angezeigten Port per **SSH** verbinden. Die **SSH Verbindung** simuliert dabei den Zugriff auf den Rechner "vor Ort", Sie erreichen deshalb auch nur den SSH Port der Maschine. Die Zugangsdaten für die VM sind die in der vorherigen Aufgabe gefundenen. Wenn Sie die Aufgabe nicht lösen konnten, können Sie alternativ auch die Zugangsdaten `hackpra:hackpra` verwenden. In einem echten **Live-Analyse Szenario** sollten Sie so wenig wie möglich am System ändern. Der Einfachheit halber, können Sie auf den bereitgestellten VMs alle Pakete die Sie benötigen einfach installieren. Achten Sie jedoch darauf, dass bei jedem Neustart die VM zurückgesetzt wird!

### 1. Cat Pics

**(2 P.)**

- Identifizieren Sie die **Pakete**, die nach der Installation des Systems vom Benutzer installiert wurden. **(0.5 P.)**
- Identifizieren Sie die **Dienste**, die auf dem System laufen. Ignorieren Sie dabei System-Services, es geht nur um die vom Benutzer nachträglich eingerichteten Dienste. **(0.5 P.)**
- Finden Sie heraus, auf welchen **Ports** der Server lauscht. **(0.5 P.)**

  **Hinweis:** Der SSH Port ist natürlich ausgenommen. Finden Sie eine Möglichkeit die Ports lokal zu identifizieren, ein Portscan von außen ist nicht möglich.

- Was ist die scheinbare **Funktionalität** des Servers? **(0.5 P.)**

### 2. Main Memory

**(3.5 P.)**

- Verwenden Sie **LiME**, um ein **Hauptspeicherabbild** der Maschine zu erstellen. Geben Sie nicht das Speicherabbild ab, sondern beschreiben Sie nur, wie Sie vorgegangen sind. **(1 P.)**
- Erstellen Sie ein **Profil** für **Volatility 2** oder eine **Symboltabelle** für **Volatility 3** und beschreiben Sie, wie Sie dabei vorgegangen sind. **(1 P.)**
- Warum hätte die Polizei ohne Sie wahrscheinlich nicht die wahre **Funktionalität** des Servers erkannt? Beschreiben Sie die gefundenen **Schutzmaßnahmen**. **(1 P.)**

  **Hinweis:** Analysieren Sie das Speicherabbild mit **Volatility** und nutzen Sie bereitgestellte Module um sich z.B. Prozesse oder Kernel Module anzeigen zu lassen.

- Welcher zusätzliche **Service** läuft auf dem Server und wie haben Sie ihn gefunden? **(0.5 P.)**

### 3. RhinoShare

**(1.5 P.)**

- Wo befindet sich das **Binary** des Services? Auf welchem **Port** ist dieser Service erreichbar und welche **Nachricht** wird beim Verbinden angezeigt? **(1 P.)**
- Welche **Benutzer** sind autorisiert auf den Service zuzugreifen? **(0.5 P.)**

### 4. Illegal Files

**(4 P.)**

- Wo befinden sich die mit dem Service hochgeladenen **Dateien** und welche **Eigenheiten** fallen Ihnen bei diesen Dateien auf? Beschreiben Sie, wie Sie die Dateien analysiert haben. **(1 P.)**
- Analysieren Sie den **Prozessspeicher** nach Informationen, die Ihnen Zugriff auf den wahren Inhalt der Dateien ermöglichen. Beschreiben Sie dabei Ihr Vorgehen, nach was Sie suchen und wo Sie es gefunden haben. **(2 P.)**

  **Hinweis:** Mit **Volatility 3** ist es noch nicht möglich den Prozessspeicher von Linux Memory-Dumps zu extrahieren. Verwenden Sie dafür entweder **Volatility 2** oder **GDB**. Statische Analyse des Binaries kann außerdem hilfreich sein!

- Nutzen Sie die gefundenen Informationen um den eigentlichen Inhalt der hochgeladenen Dateien auszulesen. **(1 P.)**

---

**Punkteverteilung:** 4 + 10 + 11 = **25 Punkte**

**Hinweis:** Auf diesem Blatt können Sie beim Erreichen von mehr als 20 Punkten bis zu 5 Bonuspunkte sammeln, die Ihnen am Ende auf die Gesamtwertung mit angerechnet werden. Bestanden ist das Blatt ab 10 Punkten und die volle Punktzahl ist ab 20 Punkten erreicht!

# 5. Binary Security

**Übungsblatt 5**

**Hackerpraktikum**

**FAU Erlangen-Nürnberg, Lehrstuhl für Informatik 1**

Willkommen bei **VulnGames Industries**! Als IT-Sicherheitsbeauftragter sind Sie allein für die Sicherheit der entwickelten Spiele, wie auch des Studios verantwortlich.

---

## Game Labrys (Aufgabe 1)

**(10 P.)**

Als Ihre erste Aufgabe sollen Sie eine Sicherheitsanalyse unseres neusten Titels "Labrys" durchführen. Laden Sie sich das Spiel "Labrys" aus dem StudOn herunter. Für Hinweise zur Installation und Steuerung des Spiels lesen Sie bitte die README.txt. Neue Level können Sie mit einem Text-Editor erstellen, bspw. indem Sie die Datei `./level5/labyrinth` editieren. Alle folgenden Aufgaben können Sie wahlweise mit `labrys.32` oder `labrys.64` lösen.

### 1. Cracking

**(1.5 P.)**

Zuerst versuchen Sie das Spiel zu cracken um den Kopierschutz des Spiels zu überprüfen.

#### a) Keygen

- Erstellen Sie einen gültigen Lizenzschlüssel für das Spiel. **(0.5 P.)**
- Schreiben Sie einen Key-Generator, der mehrere Schlüssel generiert. **(0.5 P.)**

#### b) Patch

- Modifizieren Sie das Spiel, so dass es auch ohne Lizenz startet. **(0.5 P.)**

### 2. Cheating

**(1.5 P.)**

Als nächstes Versuchen Sie sich Vorteile gegenüber Mitspielern durch Cheaten zu verschaffen.

#### a) Wallhack

- Modifizieren Sie das Spiel, so dass Sie horizontal durch Wände laufen können ohne dabei herunterzufallen. **(0.5 P.)**
  - **Tipp:** Verändern Sie die Methode(n) `collide`.

#### b) Flyhack

- Modifizieren Sie das Spiel, so dass Sie fliegen können. **(0.5 P.)**
  - **Tipp:** Verändern Sie die Methode `gravity`.

#### c) Speedhack

- Modifizieren Sie das Spiel, so dass Sie schneller werden. **(0.5 P.)**
  - **Tipp:** Verändern Sie den Multiplikator in `step_forward` oder `save_state`.

### 3. Exploitation

**(7 P.)**

In den letzten Monaten hat sich in der Betatester-Community bereits ein großer Markt für selbsterstellte Levels etabliert. Zeigen Sie nun, dass sich über ausgetauschte Level das Spiel exploiten lässt.

#### a) Shellcode Injection

- Gestalten Sie Level 5 derart, dass Schadcode auf dem Stack des Spielers ausgeführt wird. Beachten Sie, dass ASLR aktiviert ist. **(2.5 P.)**
  - **Tipp:** Verwenden Sie zur Demonstration den Shellcode von den Folien oder beliebigen Shellcode aus dem Internet, um `/bin/sh` auszuführen.

#### b) Compiler Security

- Aufgrund Ihres Exploits aus der ersten Teilaufgabe hat die Entwicklungsabteilung neue Binaries (`labrys_rop.{32,64}`) erstellt, welche vom Quellcode identisch sind, nun aber mit "allen nur erdenklichen Sicherheitsfeatures" kompiliert wurden. Nun sei eine Ausnutzung der Schwachstelle "vollkommen unmöglich". Welche Compilereinstellung wurde tatsächlich verändert? Nennen Sie (mindestens) eine weitere Compileroption, die genutzt werden könnte, um das Ausnutzen der von Ihnen aufgezeigten Sicherheitslücke zu erschweren und begründen Sie ihre Antwort kurz. **(1 P.)**

#### c) Return Oriented Programming

- Verwenden Sie nun die "sicheren" Binaries `labrys_rop.{32,64}` und entwickeln Sie einen Exploit, der ihnen trotz der neuen Sicherheitsfeatures erlaubt eine Shell zu spawnen. **(3.5 P.)**
  - **Tipp:** Tools wie `github.com/JonathanSalwan/ROPgadget` und `github.com/sashs/Ropper` unterstützen Sie bei der Suche nach Gadgets.

---

## Malware Analyse (Aufgabe 2)

**(15 P.)**

Am späten Abend ruft Sie ein verzweifelter Kollege aus der Entwicklungsabteilung an. Er habe sich "zur Inspiration" ein gecracktes Spiel heruntergeladen und sich dabei wohl einen Virus eingefangen. "Alles" sei "plötzlich weg", inklusive des Konzepts für das neue Projekt an dem er gerade arbeite und jetzt werde er auch noch erpresst. Um dem neuen Kollegen zu helfen, sichern Sie ihm Ihre Unterstützung zu, woraufhin dieser Ihnen ein VM-Abbild seines Computers schickt.

**Warnung:** Bei dem zu untersuchenden Binary handelt es sich um echte Schadsoftware! Führen Sie diese daher niemals auf Ihrem eigenen Produktivsystem aus! Bitte überweisen Sie keine Kryptowährung, selbst wenn Sie die Malware dazu auffordern sollte!

**Tipp:** In dieser Aufgabe geht es lediglich um die zu untersuchenden Binaries. Eine forensische Analyse des Systems ist weder verlangt noch zielführend.

**Tipp:** Die Teilaufgaben bauen kaum aufeinander auf und können daher größtenteils unabhängig voneinander bearbeitet werden!

### 1. Anti-Reversing

**(1.5 P.)**
Zuerst werfen Sie einen ersten Blick mit einem Disassembler (z.B. IDA, Ghidra, etc.) Ihrer Wahl auf das Programm. Allerdings müssen Sie schnell feststellen, dass sich die Malware mit verschiedenen Techniken vor statischer Analyse schützt.

#### a) String-Obfuscation

- Das Programm verschleiert nahezu alle genutzten Strings. Wie werden die Strings vor dem statischen Auslesen geschützt? **(0.5 P.)**

#### b) Obfuscation

- Zeigen Sie an zwei weiteren Beispielen, wie das Programm die statische Analyse erschwert und erklären Sie kurz die verwendeten Techniken. Die in den nächsten Aufgaben aufgeführten Techniken (Anti-Sandbox, Anti-Debugging, Nachladen & Packer) sind davon ausgenommen. **(1 P.)**

### 2. Anti-Sandbox

**(1.5 P.)**
Sie versuchen die Malware in der gelieferten VM zu starten. Allerdings verhält sich das Programm nicht so, wie von Ihrem Kollegen geschildert.

- Inwiefern verhält sich das Programm anders, wenn es eine VM (bzw. Debugging Versuche) erkennt? Erläutern Sie die beiden implementierten Mechanismen zur VM-Erkennung und entfernen Sie diese, sodass sich das modifizierte Binary in der mitgelieferten VM ausführen lässt. **(1.5 P.)**

### 3. Anti-Debugging

**(3.5 P.)**
Nachdem Sie das Programm in einer VM zum Laufen gebracht haben, versuchen Sie die Funktionsweise der Malware mit einem Debugger zu erkunden. Dabei müssen Sie ziemlich schnell feststellen, dass sich das Programm auch gegen Debugging zu schützen versucht.

#### a) Debugger-Erkennung

- Erläutern Sie 5 Techniken, mit denen die Malware Debugging Versuche erkennt und patchen Sie diese Versuche, sodass Sie das Programm normal mit einem Breakpoint auf `main` debuggen können. **(2.5 P.)**

#### b) Anti-Debugging

- Erläutern Sie, wie sich das Programm zusätzlich zur Erkennung gegen Debugging schützt und entfernen Sie diesen Schutz, sodass Sie das Programm effizient debuggen können. Geben Sie ein modifiziertes Programm ab, dass sich effizient mit einem Breakpoint auf `main` debuggen lässt und dabei maliziöses Verhalten zeigt. **(1 P.)**

### 4. Nachladen & Packer

**(4 P.)**
Glücklicherweise ist in der Schadsoftware auch eine Entschlüsselungskomponente enthalten. In dieser Aufgabe müssen Sie drei Schichten von Schutz durchbrechen, um diese Funktionalität freizuschalten. In jeder Schicht wird jeweils einfach ein Passwort überprüft. Allerdings nutzen die Schichten verschiedene Möglichkeiten, um sich vor einer statischen Analyse zu schützen.
**Tipp:** Sollten Sie Stufe 1 nicht lösen können, können Sie dennoch die nächsten Stufen lösen. Nutzen Sie hierzu die im StudOn verfügbare Datei `Decryptor`.

#### a) Stufe 1

- Das Programm lädt zur Laufzeit dynamisch Code nach. Erläutern Sie, wo sich der nachgeladene Code auf dem System befindet und geben Sie das darin verwendete Passwort im Klartext an. **(0.5 P.)**

#### b) Mini Exploitation

- Stufe 1 enthält eine potenzielle Schwachstelle. Worum handelt es sich, bzw. wofür können derartige Sicherheitslücken beispielsweise ausgenutzt werden? **(1 P.)**

#### c) Stufe 2

- Aus Stufe 1 heraus wird das Programm `Decryptor` aufgerufen. Wie ist dieses Programm geschützt? Entfernen Sie den Schutz und geben Sie das verwendete Passwort im Klartext an. **(0.5 P.)**
  - **Tipp:** Nutzen Sie den Befehl `strings`.

#### d) Stufe 3

- Wo verbirgt sich die 3. Stufe und wie ist sie geschützt? **(0.5 P.)**

#### e) Exploitation

- Welches Sicherheitsfeature des Compilers musste für die Implementierung von Stufe 3 deaktiviert werden? Nutzen Sie diesen Umstand und entwickeln Sie ein Exploit, das Ihnen eine Shell öffnet. **(1.5 P.)**

### 5. Analyse

**(4.5 P.)**

Nachdem Sie nun alle Schutztechniken der Malware beseitigt haben, können Sie nun Ihre Analyse durchführen.

#### a) Verhalten

- Beschreiben Sie kurz das Verhalten und den Aufbau (3 Komponenten/Dateien) der Malware. Welche Dateien sind von der Verschlüsselung durch die Malware betroffen? **(1 P.)**

#### b) Verschlüsselung

- Erläutern Sie den Verschlüsselungsmechanismus, beantworten Sie dabei folgende Fragen: Welche beiden Technologien werden in welcher Art und Weise für die Verschlüsselung der Dateien verwendet? Welche 3 Elemente enthält eine von der Malware verschlüsselte Datei? Ist es möglich ohne die in der Malware enthaltene Entschlüsselungskomponente (Decryptor) die Dateien wieder zu entschlüsseln? Begründen Sie Ihre Antworten kurz. **(1.5 P.)**

#### c) Datenabfluss

- Wird Kontakt durch die Malware mit dem Internet aufgenommen? Wenn ja mit welchem Server/welcher URL? Sind Daten abgeflossen? Wenn ja, welche? **(1 P.)**

#### d) Ein böses Spiel

- Das Programm verlangt, dass Sie sehr lange spielen müssen, um Ihre Dateien entschlüsseln zu können. Patchen Sie das Programm, sodass Sie weniger lange spielen müssen. Werden nun direkt Ihre Dateien entschlüsselt? **(0.5 P.)**

#### e) Entschlüsselung

- Unter Beachtung Ihrer Erkenntnisse aus der Teilaufgabe 4(a-d) und der letzten Teilaufgabe: Entschlüsseln Sie die verschlüsselten Dateien auf dem Desktop. An welchem neuen Projekt hat Ihr Kollege gearbeitet? **(0.5 P.)**

---

**Punkteverteilung:** 10 + 15 = **25 Punkte**

**Hinweis:** Auf diesem Blatt können Sie beim Erreichen von mehr als 20 Punkten bis zu 5 Bonuspunkte sammeln, die Ihnen am Ende auf die Gesamtwertung mit angerechnet werden.
