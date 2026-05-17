////////////////////////////////
///   solarsystemonload.js   ///
////////////////////////////////


//Questo file contiene le funzioni da eseguire dopo che la finestra avrà caricato correttamente

//Lo stream console viene pulito
console.clear()
console.log('Sistema solare creato da Riccardo Ciucci.\n')
console.log('Inizializzando il modello...')
//Vengono assegnati i valori al Sole
Sun.Generate(0, 696340000, 'Sun', 0, 0, 0)
Sun.color = '#FFFF00'

//Vengono disposte le funzioni di aggironamento della pagina
SetValuesRuntime()
//Il modello viene aggiornato 4 volte al secondo
setInterval(SolarSystem.update, 250)
document.getElementById('allscope').value = first.all * Math.pow(10, 10)
document.getElementById('scopesize').value = first.planets
document.getElementById('sunsize').value = first.sun
document.getElementById('rvertical').addEventListener('input', function () {
    SolarSystem.yrad = Math.cos(this.value)
})
document.getElementById('draworbits').addEventListener('change', function () {
    SolarSystem.orbits = !SolarSystem.orbits
})
document.getElementById('drawcolors').addEventListener('change', function () {
    SolarSystem.colors = !SolarSystem.colors
})
document.getElementById('tval').addEventListener('input', function () {
    SolarSystem.reftime = this.value
    console.log('Velocità tempo impostata a ' + SolarSystem.reftime)
})
document.getElementById('tunit').addEventListener('change', function () {
    SolarSystem.timeu = this.value
    console.log('Unità di tempo impostata a ' + SolarSystem.timeu)
})

SolarSystem.canv.oncontextmenu = function (evt) {
    evt.preventDefault()
}

//Viene creato e avviato il modello
SolarSystem.Create(Sun, 'canv')
SolarSystem.Start()
//Il tempo inizia a scorrere
SolarSystem.timerunning = true

//Tutto è pronto!
console.log('Simulazione iniziata!')