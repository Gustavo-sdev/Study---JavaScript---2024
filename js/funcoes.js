function recuperarNumeros()
 
 
 function somar(){
            const n1 = Number(document.getElementById('n1').value)
            const n2 = Number(document.getElementById('n1').value)

            const soma = n1 + n2

            document.getElementById('resultado').innerHTML = 'O resultado é ' + soma

        }

        function dividir(){
                const n1 = document.getElementById('n1').value
                const n2 = document.getElementById('n2').value
               
                const resultado = document.getElementById('resultado')

                resultado.innerHTML = "O resultado é " + (Number(n1) / Number(n2))
           }

           function subtrair(){
                const n1 = document.getElementById('n1').value
                const n2 = document.getElementById('n2').value
               
                const resultado = document.getElementById('resultado')

                resultado.innerHTML = "O resultado é " + (Number(n1) - Number(n2))
           }

           function multiplicar(){
                const n1 = document.getElementById('n1').value
                const n2 = document.getElementById('n2').value
               
                const resultado = document.getElementById('resultado')

                resultado.innerHTML = "O resultado é " + (Number(n1) * Number(n2))
           }