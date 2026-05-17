//////////////////////////
///   solarsystem.js   ///
//////////////////////////




//Costanti già calcolate:
var P =  3.14159265359; //Pi
var P2 = 6.28318530718; //2 volte Pi
var HP = 1.57079632679; //Mezzo Pi

//Pianeta
class Planet {
    //Nome (stringa)
    name = '';
    //Attuale posizione x rispetto al centro dell'orbita [m]
    x = 0;
    //Attuale posizione y rispetto al centro dell'orbita [m]
    y = 0;
    //Angolo attuale dell'orbita [radianti]
    alpha = 0;
    //velocità radiale [radianti]
    speed = 0;
    //Larghezza semiasse maggiore [m]
    orbitX = 0;
    //Larghezza semiasse minore [m]
    orbitY = 0;
    //Raggio del pianeta [m]
    radius = 0;
    //Posizione iniziale [radianti]
    startAngle = 0;
    //Colore del pianeta
    color = '#000000';

    focus = 1;
    /**
     * Assegna i valori alla classe
     * @param {string} name        Nome pianeta
     * @param {string} color       Colore RGB Hex
     * @param {number} T           Periodo di rivoluzione [giorni]
     * @param {number} width       Raggio pianeta [m]
     * @param {number} orbitXwidth Larghezza semiasse maggiore [m]
     * @param {number} orbitYwidth Larghezza semiasse minore [m]
     * @param {number} focus       Ingrandimento del singolo pianeta
     * @param {number} startAngle  Angolo a cui si trova il pianeta alla data di generazione del sistema
     */
    Create(name, color, T, width, orbitXwidth, orbitYwidth, focus = 1, startAngle = 1) {
        this.name = name
        this.color = color
        this.speed = P2 / (T * 24) 
        this.radius = width
        this.orbitX = orbitXwidth
        this.orbitY = orbitYwidth
        this.startAngle = startAngle
        this.alpha = this.startAngle
    } 
    /**
     * Aggiorna il pianeta variando l'angolo e ricalcolando le posizioni X e Y
     * @param {number} time 
     */
    Refresh(time) {
        this.alpha += this.speed * time;
        while (this.alpha > P2) {
            this.alpha -= P2
        }
        while (this.alpha < 0) {
            this.alpha += P2
        }
        this.x = this.orbitX * Math.cos(this.alpha)
        this.y = this.orbitY * Math.sin(this.alpha)
    }
}


//Raggruppamento dei dati di una stella
class Star {
    //Nome
    name = '';
    //Raggio della stella
    size = 0;
    //Posizione X rispetto al punto centrale del sistema
    x = 0;
    //Posizione Y rispetto al punto cetrale del sistema
    y = 0;
    //Angolo dell'orbita rispetto al punto centrale sistema [radianti]
    alpha = 0;
    //Velocità angolare [radianti]
    speed = 0;
    //Colore della stella
    color = '#FFFFFF';
    /**
     * Assegna i valori
     * @param {number} alpha Angolo iniziale dell'orbita
     * @param {number} size  raggio della stella [m]
     * @param {string} name  nome della stelle
     * @param {number} speed velocità angolare [rad]
     * @param {number} x     Posizione X
     * @param {number} y     Posizione Y
     */
    Generate(alpha, size, name, speed, x, y) {
        this.alpha = alpha;
        this.size = size;
        this.name = name;
        this.speed = speed;
        this.x = x;
        this.y = y;
    }
};
/**
 * Teorema di Pitagora = sqrt(x * x + y * y)
 * @param {number} x 
 * @param {number} y 
 */
function PITAGO(x, y){
    return (Math.sqrt(x * x + y * y))
}

/**
 * Crea una classe pianeta dai valori
 * @param {string} name        Nome pianeta
 * @param {string} color       Colore pianeta
 * @param {number} T           Periodo rivoluzione [giorni]
 * @param {number} width       Raggio de pianeta [m]
 * @param {number} orbixXwidth Semiasse maggiore orbita [m]
 * @param {number} orbitYwidth Semiasse minore orbita [m]
 * @param {number} focus       Ingrandimento singolo pianeta
 * @param {number} orbitDeg
*/
function getPlanet(name, color, T, width, orbitXwidth, orbitYwidth, focus = 1, startAngle = 0, orbitDeg = 0) {
    var planet = new Planet()
    planet.Create(name, color, T, width, orbitXwidth, orbitYwidth, focus, startAngle)
    planet.orbitDeg = orbitDeg
    return planet
}

/**
  * Copia sulla ClipBoard la stringa
  * @param {string} val
*/
function copyToClipboard(val) {
    var txt = document.createElement('textarea')
    txt.value = val
    document.body.appendChild(txt)
    txt.select()
    txt.setSelectionRange(0, val.length)
    document.execCommand('copy')
    document.body.removeChild(txt)
}


//Valori iniziali pagina
var first = {
    //Ingrandimento Sole
    sun: 60,
    //Ingrandimento Pianeti
    planets: 800, 
    //Ingrandimento di tutto il sistema
    all: 0.0000000009
};
function OpenSelectDateDlg() {
    document.getElementById('datedlg').style.display = 'block'
}
function CloseSelectDateDlg() {
    document.getElementById('datedlg').style.display = 'none'
}
//Converte una data in giorni dal 01 / 01 / 2000
function YearToD(year = 2000, month = 1, day = 1) {
    var num = day - 1
    for (var i = 1; i < month; i++) {
        switch (i) {
            case 11:
            case 4:
            case 6:
            case 9:
                num += 30
                break
            case 2:
                num += 28
                break
            default:
                num += 31
        }
    }
    for (var i = 2000; i < year; i++) {
        if ((i % 4 == 0 && i % 100 != 0) || (i % 400 == 0)) {
            num++
        }
        num += 365
    }
    if (((year % 4 == 0 && year % 100 != 0) || (year % 400 == 0)) && month > 2) {
        num++
    }
    return num
}

/**
 * Imposta una data alla simulazione
 * @param {string} str Data come stringa "aaaa-mm-gg"
*/
function SetDate(str = '') {
    if (str == '') {
        return
    }
    var time = YearToD(str.substring(0, 4), str.substring(5, 7), str.substring(8, 10)) - SolarSystem.startdate
    for (var i = 0; i < SolarSystem.planets.length; i++) {
        SolarSystem.planets[i].alpha = SolarSystem.planets[i].startAngle + SolarSystem.planets[i].speed * time
        SolarSystem.planets[i].Refresh(0)
    }
    SolarSystem.updateTable()
    CloseSelectDateDlg()
}
//Questa funzione aggiunge dei eventListeners per i cambiamenti voluti dall'utente
function SetValuesRuntime() {
    document.getElementById('scopesize').addEventListener('input', function () {
        var val = document.getElementById('scopesize').value
        if (val == '') {
            val = first.planets
        }
        SolarSystem.planetScope = val
    })
    document.getElementById('sunsize').addEventListener('input', function () {
        var val = document.getElementById('sunsize').value
        if (val == '') {
            val = first.sun
        }
        SolarSystem.sunScope = val
    })
    document.getElementById('allscope').addEventListener('input', function () {
        var val = document.getElementById('allscope').value
        if (val == '') {
            SolarSystem.focus = first.all
        } else {
            SolarSystem.focus = val * Math.pow(10, -10)
        }
    })
}