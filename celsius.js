const prompt = require ("prompt-sync")();


function celsiusParaFahrenheit (celsius){

let fairenheit = (celsius * 9/5 ) + 32;
return fairenheit;


}
let celsius = Number (prompt("Digite a temperatura  em ºC: "));
console.log( ` ${celsius} °C = ${celsiusParaFahrenheit(celsius)} ºF `);