let R1 = 0;
let R2 = 0;
let R3 = 0;

let V1 = 0;
let V2 = 0;
let V3 = 0;

let I1 = 0;
let I2 = 0;
let I3 = 0;

let P1 = 0;
let P2 = 0;
let P3 = 0;



const Mostrar = () => {

RT=R1+ R2+ R3
VT=  V1 +V2 +V3
IT= I1 +I2 +I3
PT= P1 +P2 +P3
  
 document.getElementById("resultado").innerHTML = `

    <table>

        <thead>

            <tr>
                <th>ELEMENTO</th>
                <th>RESISTENCIA</th>
                <th>VOLTAJE</th>
                <th>CORRIENTE</th>
                <th>POTENCIA</th>
                <th>PRUEBA</th>
            </tr>

        </thead>

        <tbody>

            <tr>
                <td>R1</td>
                <td>${R1}</td>
                <td>${V1}</td>
                <td>${I1}</td>
                <td>${P1}</td>
                
            </tr>

        </tbody>
         <tbody>

            <tr>
                <td>R2</td>
                <td>${R2}</td>
                <td>${V2}</td>
                <td>${I2}</td>
                <td>${P2}</td>
            </tr>

        </tbody>
 <tbody>

            <tr>
                <td>R3</td>
                <td>${R3}</td>
                <td>${V3}</td>   
                <td>${I3}</td>
                <td>${P3}</td>
            </tr>

        </tbody>

 <tbody>

            <tr>
                <td>FUENTE</td>
                <td>${RT}</td>
                <td>${VT}</td>
                <td>${IT}</td>
                <td>${PT}</td>
                <td>${VT}</td>

            </tr>

        </tbody>

    </table>

    `

}

const calcular = () => {

    R1 = Number(document.getElementById("R1").value)
    I1 = Number(document.getElementById("I1").value)

    R2 = Number(document.getElementById("R2").value)
    I2 = Number(document.getElementById("I2").value)

    R3 = Number(document.getElementById("R3").value)
    I3 = Number(document.getElementById("I3").value)


    V1 = R1 * I1
    V2 = R2 * I2
    V3 = R3 * I3


    P1 = V1 * I1
    P2 = V2 * I2
    P3 = V3 * I3


    RT = R1 + R2 + R3
    VT = V1 + V2 + V3
    IT = I1 + I2 + I3
    PT = P1 + P2 + P3

    Mostrar()

}

