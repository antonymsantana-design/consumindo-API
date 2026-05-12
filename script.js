async function dolar() {
    try {
        const real = Number(document.getElementById('real').value)
        const dolar = await fetch(`https://economia.awesomeapi.com.br/json/last/USD-BRL`)
        const dados = await dolar.json()
        document.getElementById('pdolar').innerHTML = `cotação o dolar: ${dados.USDBRL.bid} <br> conversão para dolar: ${(real / dados.USDBRL.bid).toFixed(2)} <br> conversão para real: ${(dados.USDBRL.bid * dados.USDBRL.ask).toFixed(2)}` 
    }
    catch (erro) {
        console.log(erro)
    }
}
async function paisn() {
  try{
    const npais = document.getElementById('paisi').value
    const pais = await fetch(`https://restcountries.com/v3.1/name/${npais}`)
    const dadosp = await pais.json()
    document.getElementById('imgpais').innerHTML = `<img src="${dadosp[0].flags.png}" alt="pais">`

  }catch(erro){
    console.log(erro)
  }

}
async function dog(){
    try{
        const cao = await fetch('https://dog.ceo/api/breeds/image/random')
        const dadosc = await cao.json()
        document.getElementById('dogs').innerHTML = `<img src="${dadosc.message}" alt="dogis">`
    }catch(erro){
        console.log(erro)
    }
} 
async function clima(){
    try{
        const cidade = document.getElementById('cidade').value
        const clima = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${cidade}&units=metric&appid=def8d0f009b7b4b44872c4e7a42838d2`)
        const dadost = await clima.json()
        document.getElementById('climas').innerHTML = `<p>Temperatura : ${dadost.main.temp}</p> <br> <p>Minima : ${dadost.main.temp_min}</p> <br> <p>Maxima : ${dadost.main.temp_max}</p> <br> <p>Umidade : ${dadost.main.humidity}</p> <br> <p>Vento : ${dadost.wind.speed}</p>`
        document.getElementById('iconclima').innerHTML = `<img src="https://openweathermap.org/payload/api/media/file/${dadost.weather[0].icon}.png" alt="icone">`
    }catch(erro){
        console.log(erro)
    }
}

