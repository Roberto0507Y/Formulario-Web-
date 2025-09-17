async function cargarEmpleados() {
    const res = await fetch("empleados.php?action=leer");
    const data = await res.json();
    let filas = "";
    data.forEach(emp => {
        filas += `<tr onclick="seleccionarEmpleado(${emp.id_empleado}, '${emp.codigo}', '${emp.nombres}', '${emp.apellidos}', '${emp.direccion}', '${emp.telefono}', '${emp.nacimiento}', '${emp.puesto}')">
            <td>${emp.codigo}</td>
            <td>${emp.nombres}</td>
            <td>${emp.apellidos}</td>
            <td>${emp.direccion}</td>
            <td>${emp.telefono}</td>
            <td>${emp.nacimiento}</td>
            <td>${emp.puesto}</td>
        </tr>`;
    });
    document.querySelector("#tablaEmpleados tbody").innerHTML = filas;
}

function seleccionarEmpleado(id, codigo, nombres, apellidos, direccion, telefono, nacimiento, puesto) {
    document.getElementById("id_empleado").value = id;
    document.getElementById("codigo").value = codigo;
    document.getElementById("nombres").value = nombres;
    document.getElementById("apellidos").value = apellidos;
    document.getElementById("direccion").value = direccion;
    document.getElementById("telefono").value = telefono;
    document.getElementById("nacimiento").value = nacimiento;
    document.getElementById("puesto").value = puesto;
}

async function crearEmpleado() {
    let datos = new FormData(document.getElementById("formEmpleado"));
    datos.append("action", "crear");
    await fetch("empleados.php", { method: "POST", body: datos });
    cargarEmpleados();
}

async function actualizarEmpleado() {
    let datos = new FormData(document.getElementById("formEmpleado"));
    datos.append("action", "actualizar");
    await fetch("empleados.php", { method: "POST", body: datos });
    cargarEmpleados();
}

async function borrarEmpleado() {
    let datos = new FormData();
    datos.append("id_empleado", document.getElementById("id_empleado").value);
    datos.append("action", "borrar");
    await fetch("empleados.php", { method: "POST", body: datos });
    cargarEmpleados();
}

cargarEmpleados();
