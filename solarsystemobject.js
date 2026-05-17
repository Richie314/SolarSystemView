///////////////////////////////
///  solarsystemobject.js   ///
///////////////////////////////



//Sistema Solare
var SolarSystem = {
    //Stella
    star: new Star(),
    //Giorno iniziale
    startdate: 0,
    //Angolazione di visione slider control
    yrad: 1,
    //Array di pianeti
    planets: [
        getPlanet('Mercurio', '#99CCFF', 88, 2439500, 57.91E+9, 56.67E+9, 1, 0),
        getPlanet('Venere', '#FFCC99', 224.7, 6051800, 108.21E+9, 108.21E+9, 1, 0),
        getPlanet('Terra', '#3399FF', 365.25, 6371000, 149.60E+9, 149.58E+9, 1, 0),
        getPlanet('Marte', '#FF0000', 687, 3389500, 227.00E+9, 226.01E+9, 1, 0),
        getPlanet('Giove', '#FF9933', 11.9 * 365, 69911000, 778.57E+9, 777.64E+9, 1, 0),
        getPlanet('Saturno', '#E0E0E0', 29.46 * 365, 58232000, 1433.53E+9, 1431.24E+9, 1, 0),
        getPlanet('Urano', '#0000CC', 84.01 * 365, 25362000, 2872.46E+9, 2869.46E+9, 1, 0),
        getPlanet('Nettuno', '#99CCFF', 164.8 * 365, 24622000, 4495.06E+9, 4494.77E+9, 1, 0)
    ],
    //Il modello è stato caricato?
    created: false,
    //Il tempo scorre?
    timerunning: false,
    //Disegna i pianeti a colori
    colors: true,
    //Disegna orbite
    orbits: true,
    //Id della Canvas
    id: '',
    //Ingrandimento sistema
    focus: first.all,
    //Ingrandimento pianeti
    planetScope: first.planets,
    //Ingrandimento Sole
    sunScope: first.sun,
    reftime: 4,
    //unità misura tempo [s] [minuti] [h] [giorni]
    timeu: '0',
    //HTML5 Canvas
    canv: document.getElementById('canv'),
    //HTML5 Canvas 2dContext
    ctx: document.getElementById('canv').getContext('2d'),
    //Div tabella
    table: document.getElementsByClassName('planet'),
    /**
     * Crea il sistema
     * @param {Star} star      Stella
     * @param {string} canv    id dell'oggetto HTML5 Canvas dove disegnare
     */
    Create(star, canv) {
        this.id = canv
        this.star = star
        this.created = true
    },
    /**
     * Aggiorna il sistema
     * @param {number} val quante ore devono passare
     */
    Refresh(val = 1) {
        for (var i = 0; i < this.planets.length; i++) {
            this.planets[i].Refresh(val)
        }
    },
    //Ferma lo scorrere del tempo
    timestop() {
        this.timerunning = !this.timerunning
        if (this.timerunning) {
            document.getElementById('timestop').innerHTML = 'Ferma il tempo'
        } else {
            document.getElementById('timestop').innerHTML = 'Fai scorrere il tempo'
        }
    },
    /**
     * Converte da coordinate cartesiane a coordinate Canvas sull'asse X
     * @param {number} value
     */
    getCanvX(value) {
        return ( value + this.canv.width / 2)
    },
    /**
     * Converte da coordinate cartesiane a coordinate Canvas sull'asse Y
     * @param {number} value
     */
    getCanvY(value) {
        return (this.canv.height / 2 - value * this.yrad)
    },
    /**
     * Copia i valori sulla Clipboard
     */
    getCopy() {
        var buff = 'Pianeta\tPosizione X [10^6 km]\tPosizione Y [10^6 km]\tDistanza da Sole [10^6 km]\tAngolo [rad]\n'
        for (var i = 0; i < SolarSystem.planets.length; i++) {
            buff += SolarSystem.planets[i].name + '\t' +
                (SolarSystem.planets[i].x * Math.pow(10, -9)).toFixed(2) + '\t' + (SolarSystem.planets[i].y * Math.pow(10, -9)).toFixed(2) + '\t' + 
                (Math.sqrt(SolarSystem.planets[i].x * SolarSystem.planets[i].x + SolarSystem.planets[i].y * SolarSystem.planets[i].y) * Math.pow(10, -9)).toFixed(2)+ '\t' +
                SolarSystem.planets[i].alpha.toFixed(2) + '\n'
        }
        copyToClipboard(buff)
    },
    //Aggiorna la tabella
    updateTable() {
        for (var i = 0; i < SolarSystem.planets.length; i++) {
            SolarSystem.table[i].innerHTML = '<td>' + SolarSystem.planets[i].name + '</td><td>' +
                (SolarSystem.planets[i].x * Math.pow(10, -9)).toFixed(2) + '</td><td>' + (SolarSystem.planets[i].y * Math.pow(10, -9)).toFixed(2) + '</td><td>' + 
                (Math.sqrt(SolarSystem.planets[i].x * SolarSystem.planets[i].x + SolarSystem.planets[i].y * SolarSystem.planets[i].y) * Math.pow(10, -9)).toFixed(2)+ '</td><td>' +
                SolarSystem.planets[i].alpha.toFixed(2) + '</td>'
        }
    },
    //Aggiorna il tutto
    update() {
        if (SolarSystem.timerunning) {
            switch(SolarSystem.timeu) {
            case '1':
                SolarSystem.Refresh(SolarSystem.reftime * 24)
                break
            case '2':
                SolarSystem.Refresh(SolarSystem.reftime * 168)
                break
            case '3':
                SolarSystem.Refresh(SolarSystem.reftime * 5040)
                break
            default:
                SolarSystem.Refresh(SolarSystem.reftime)
            }
            SolarSystem.updateTable()
        }
    },
    /**
     * Disegna un pianeta dato l'indice
     * @param {number} i indece 
     */
    drawP(i) {
        if (SolarSystem.colors) {
            SolarSystem.ctx.strokeStyle = SolarSystem.planets[i].color
            SolarSystem.ctx.fillStyle = SolarSystem.planets[i].color
        } else {
            SolarSystem.ctx.strokeStyle = '#000000'
            SolarSystem.ctx.fillStyle = '#000000'
        }
        SolarSystem.ctx.beginPath()
        SolarSystem.ctx.arc(
            SolarSystem.getCanvX(SolarSystem.planets[i].x * SolarSystem.focus),//x
            SolarSystem.getCanvY(SolarSystem.planets[i].y * SolarSystem.focus),//y
            SolarSystem.planets[i].radius * SolarSystem.focus * SolarSystem.planetScope,//raggio
            0, P2)
        SolarSystem.ctx.closePath()
        SolarSystem.ctx.stroke()
        SolarSystem.ctx.fill()
    },
    /**
     * Distgna il tutto
     */
    Draw() {
        //Pulisci schermo
        SolarSystem.ctx.fillStyle = '#000000'
        SolarSystem.ctx.fillRect(0, 0, SolarSystem.canv.width, SolarSystem.canv.height)

        //Se bisogna disegnare orbite dietro il sole
        if (SolarSystem.orbits) {
            SolarSystem.ctx.fillStyle = '#E6289A'
            SolarSystem.ctx.strokeStyle = '#E6289A'
            for (var i = 0; i < SolarSystem.planets.length; i++) {
                for (var a = 0; a < P2; a += 0.08) {
                    if (SolarSystem.yrad > 0) {
                        if (a < P) {
                            SolarSystem.ctx.beginPath()
                            SolarSystem.ctx.arc(
                                SolarSystem.getCanvX(Math.cos(a) * SolarSystem.planets[i].orbitX * SolarSystem.focus),
                                SolarSystem.getCanvY(Math.sin(a) * SolarSystem.planets[i].orbitY * SolarSystem.focus),
                                0.1, 0, P2)
                                SolarSystem.ctx.closePath()
                                SolarSystem.ctx.stroke() 
                                SolarSystem.ctx.fill()   
                        }
                    } else {
                        if (a > P) {
                            SolarSystem.ctx.beginPath()
                            SolarSystem.ctx.arc(
                                SolarSystem.getCanvX(Math.cos(a) * SolarSystem.planets[i].orbitX * SolarSystem.focus),
                                SolarSystem.getCanvY(Math.sin(a) * SolarSystem.planets[i].orbitY * SolarSystem.focus),
                                0.1, 0, P2)
                                SolarSystem.ctx.closePath()
                                SolarSystem.ctx.stroke() 
                                SolarSystem.ctx.fill()   
                        }
                    }
                }
            }
        }

        //Disegnare pianeti dietro il Sole
        for (var i = 0; i < SolarSystem.planets.length; i++) {
            if (SolarSystem.yrad > 0) {
                if (SolarSystem.planets[i].alpha > 0 && SolarSystem.planets[i].alpha < P) {
                    SolarSystem.drawP(i)
                }
            } else {
                if (SolarSystem.planets[i].alpha > P && SolarSystem.planets[i].alpha < P2) {
                    SolarSystem.drawP(i)
                }
            }
        }
        //Disegnare il SOle
        SolarSystem.ctx.strokeStyle = SolarSystem.star.color
        SolarSystem.ctx.fillStyle = SolarSystem.star.color
        SolarSystem.ctx.beginPath()
        SolarSystem.ctx.arc(SolarSystem.getCanvX(0), SolarSystem.getCanvY(0), SolarSystem.star.size * SolarSystem.focus * SolarSystem.sunScope, 0, P2)
        SolarSystem.ctx.closePath()
        SolarSystem.ctx.stroke()
        SolarSystem.ctx.fill()

        //Se bisogna disegnare le orbite
        if (SolarSystem.orbits) {
            SolarSystem.ctx.fillStyle = '#E6289A'
            SolarSystem.ctx.strokeStyle = '#E6289A'
            for (var i = 0; i < SolarSystem.planets.length; i++) {
                for (var a = 0; a < P2; a += 0.08) {
                    if(SolarSystem.yrad > 0) {
                        if (a > P) {
                            SolarSystem.ctx.beginPath()
                            SolarSystem.ctx.arc(
                                SolarSystem.getCanvX(Math.cos(a) * SolarSystem.planets[i].orbitX * SolarSystem.focus),
                                SolarSystem.getCanvY(Math.sin(a) * SolarSystem.planets[i].orbitY * SolarSystem.focus),
                                0.1, 0, P2)
                                SolarSystem.ctx.closePath()
                                SolarSystem.ctx.stroke() 
                                SolarSystem.ctx.fill()   
                        }
                    } else {
                        if (a < P) {
                            SolarSystem.ctx.beginPath()
                            SolarSystem.ctx.arc(
                                SolarSystem.getCanvX(Math.cos(a) * SolarSystem.planets[i].orbitX * SolarSystem.focus),
                                SolarSystem.getCanvY(Math.sin(a) * SolarSystem.planets[i].orbitY * SolarSystem.focus),
                                0.1, 0, P2)
                                SolarSystem.ctx.closePath()
                                SolarSystem.ctx.stroke() 
                                SolarSystem.ctx.fill()   
                        }
                    }
                }
            }
        }
        //Disegnamo i pianeti mancanti
        for (var i = 0; i < SolarSystem.planets.length; i++) {
            if (SolarSystem.yrad > 0) {
                if (SolarSystem.planets[i].alpha > P && SolarSystem.planets[i].alpha < P2) {
                    SolarSystem.drawP(i)
                }
            } else {
                if (SolarSystem.planets[i].alpha < P) {
                    SolarSystem.drawP(i)
                }
            }
        }


        //Funzione riparte
        requestAnimationFrame(SolarSystem.Draw)
    },
    //Inizializza il modello
    Start() {
        if (this.created) {
            if (this.ctx == null) {
                if (this.canv == null) {
                    this.canv = document.getElementById('canv')
                }
                this.ctx = this.canv.getContext('2d')
            }
            this.Draw()
        }
    }
};