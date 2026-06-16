// Obtener elementos de la interfaz de usuario
const formulario = document.getElementById('formulario-gasto');
const tablaMovimientos = document.getElementById('tabla-movimientos');
const contenedorSaldo = document.getElementById('saldo');
const contenedorIngresos = document.getElementById('total-ingresos');
const contenedorGastos = document.getElementById('total-gastos');

// Cargar movimientos guardados en la memoria del navegador o iniciar vacío
let movimientos = JSON.parse(localStorage.getItem('movimientos')) || [];

// Función para calcular saldos y pintar la tabla en pantalla
function actualizarInterfaz() {
    // Limpiar tabla antes de redibujar
    tablaMovimientos.innerHTML = '';

    let ingresosTotales = 0;
    let gastosTotales = 0;

    // Si no hay datos, mostrar mensaje de vacío
    if (movimientos.length === 0) {
        tablaMovimientos.innerHTML = `
            <tr>
                <td colspan="3" class="text-center py-12 text-gray-400">
                    <p class="text-lg font-medium">No hay movimientos registrados</p>
                    <p class="text-sm mt-1">Usa el formulario para añadir tu primer registro.</p>
                </td>
            </tr>`;
        contenedorSaldo.textContent = '$0.00';
        contenedorIngresos.textContent = '$0.00';
        contenedorGastos.textContent = '$0.00';
        return;
    }

    // Recorrer movimientos y agregarlos a la tabla
    movimientos.forEach((m) => {
        const cantidadNumerica = parseFloat(m.cantidad);
        
        if (m.tipo === 'ingreso') {
            ingresosTotales += cantidadNumerica;
        } else {
            gastosTotales += cantidadNumerica;
        }

        const fila = document.createElement('tr');
        fila.innerHTML = `
            <td class="py-3 text-gray-600">${m.fecha}</td>
            <td class="py-3">
                <span class="font-medium text-gray-900 block">${m.concepto}</span>
                <span class="inline-block text-xs font-semibold px-2 py-0.5 rounded-full mt-0.5 ${
                    m.tipo === 'ingreso' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                }">
                    ${m.tipo.charAt(0).toUpperCase() + m.tipo.slice(1)}
                </span>
            </td>
            <td class="py-3 text-right font-bold ${m.tipo === 'ingreso' ? 'text-green-600' : 'text-red-600'}">
                ${m.tipo === 'ingreso' ? '+' : '-'}$${cantidadNumerica.toFixed(2)}
            </td>
        `;
        tablaMovimientos.appendChild(fila);
    });

    // Calcular el saldo neto disponible
    const saldoDisponible = ingresosTotales - gastosTotales;

    // Mostrar los totales formateados en pantalla
    contenedorSaldo.textContent = `$${saldoDisponible.toFixed(2)}`;
    contenedorIngresos.textContent = `$${ingresosTotales.toFixed(2)}`;
    contenedorGastos.textContent = `$${gastosTotales.toFixed(2)}`;
}

// Escuchar el evento cuando el usuario da clic en "Guardar Registro"
formulario.addEventListener('submit', function(e) {
    e.preventDefault(); // Evita que la página se recargue

    // Capturar los valores del formulario
    const nuevoMovimiento = {
        id: Date.now(),
        fecha: document.getElementById('fecha').value,
        concepto: document.getElementById('concepto').value,
        tipo: document.getElementById('tipo').value,
        cantidad: document.getElementById('cantidad').value
    };

    // Agregar el nuevo movimiento al inicio del arreglo
    movimientos.unshift(nuevoMovimiento);

    // Guardar en la memoria local del navegador (LocalStorage)
    localStorage.setItem('movimientos', JSON.stringify(movimientos));

    // Resetear el formulario y actualizar la pantalla
    formulario.reset();
    actualizarInterfaz();
});

// Ejecutar la función para pintar los datos existentes al abrir la app
actualizarInterfaz();
