let ahorroTemporal = 0;
const claveMovimientos = 'registrosCaja'; 


function mostrarR(e) {
    e.preventDefault();
    document.querySelector('.containerRetirar').style.display = "flex";
    document.querySelector('.containerDepositar').style.display = "none";
    cargarTotalAhorro();
}

function mostrarD(e) {
    e.preventDefault();
    document.querySelector('.containerRetirar').style.display = "none";
    document.querySelector('.containerDepositar').style.display = "flex";
    cargarTotalAhorro();
}

function toggleHistorial() {
    const historial = document.getElementById('historialContainer');
    if (historial.style.display === 'none' || historial.style.display === '') { 
        mostrarHistorial();
        historial.style.display = 'block';
    } else {
        historial.style.display = 'none';
    }
}


function retirarMonto(e) {
    e.preventDefault();
    const montoRetiroInput = document.getElementById('montoRetiro');
    const montoRetiro = parseFloat(montoRetiroInput.value);

    if (isNaN(montoRetiro) || montoRetiro <= 0) {
        alert("Por favor, ingrese un monto válido para retirar.");
        return;
    }

    const ahorroActual = calcularTotalAhorrado();

    if (montoRetiro > ahorroActual) {
        alert("Fondos insuficientes.");
        return;
    }

    registrarMovimiento('Retiro', -montoRetiro); 
    
    montoRetiroInput.value = '';
    cargarTotalAhorro(); 
}


function obtenerMovimientos() {
    const movimientosGuardados = localStorage.getItem(claveMovimientos);
    return movimientosGuardados ? JSON.parse(movimientosGuardados) : [];
}

function registrarMovimiento(tipo, cantidad) {
    const movimientos = obtenerMovimientos();
    const nuevoMovimiento = {
        tipo: tipo,
        cantidad: cantidad,
        fecha: new Date().toLocaleString()
    };
    movimientos.push(nuevoMovimiento);
    localStorage.setItem(claveMovimientos, JSON.stringify(movimientos));
}

function calcularTotalAhorrado() {
    const movimientos = obtenerMovimientos();
    let total = 0;
    movimientos.forEach(mov => {
        total += mov.cantidad;
    });
    return total;
}

function cargarTotalAhorro() {
    const ahorroTotal = calcularTotalAhorrado();
    document.querySelectorAll('#resumen').forEach(p => {
        p.textContent = `$ ${ahorroTotal.toFixed(2)}`;
    });
}

function mostrarHistorial() {
    const lista = document.getElementById('listaMovimientos');
    const movimientos = obtenerMovimientos();

    if (movimientos.length === 0) {
        lista.innerHTML = '<p>No hay movimientos registrados.</p>';
        return;
    }

    let tabla = `<table border="1" style="width: 100%; border-collapse: collapse;">
        <tr>
            <th>Fecha/Hora</th>
            <th>Tipo</th>
            <th>Cantidad</th>
        </tr>`;

    const movimientosRecientes = [...movimientos].reverse(); 
    
    movimientosRecientes.forEach((mov) => {
        const cantidadMostrada = Math.abs(mov.cantidad).toFixed(2);
        const colorClass = mov.tipo === 'Depósito' ? 'color: green;' : 'color: red;';
        tabla += `<tr>
            <td>${mov.fecha}</td>
            <td>${mov.tipo}</td>
            <td style="${colorClass}">$ ${cantidadMostrada}</td>
        </tr>`;
    });

    tabla += `</table>`;
    lista.innerHTML = tabla;
}

document.querySelectorAll('.cambio').forEach(button => {
    if (button.value === 'Retirar') {
        button.addEventListener("click", mostrarR);
    } else if (button.value === 'Depositar') {
        button.addEventListener("click", mostrarD);
    }
});

document.getElementById('btnHistorial').addEventListener("click", toggleHistorial);

document.getElementById('btnCloseHistorial').addEventListener("click", toggleHistorial);


document.addEventListener('DOMContentLoaded', cargarTotalAhorro);


document.querySelectorAll('.botones-container input[type="button"]').forEach(button => {
    button.addEventListener("click", (e) => {
        const valor = parseInt(e.target.value);
        ahorroTemporal += valor;
        document.getElementById('montoTemporal').value = ahorroTemporal;
    });
});

document.getElementById('forma').addEventListener("submit", (e) => {
    e.preventDefault();
    if (ahorroTemporal > 0) {
        registrarMovimiento('Depósito', ahorroTemporal);
        ahorroTemporal = 0;
        document.getElementById('montoTemporal').value = 0;
        cargarTotalAhorro();
    } else {
        if(document.querySelector('.containerDepositar').style.display !== "none"){
            alert("El monto a depositar debe ser mayor que cero.");
        }
    }
});

document.getElementById('formaRetiro').addEventListener("submit", retirarMonto);


