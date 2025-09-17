<?php
$conexion = new mysqli("localhost", "root", "Umg2025", "Tienda");

$accion = $_REQUEST['action'] ?? '';

if ($accion == "leer") {
    $res = $conexion->query("SELECT e.*, p.puesto FROM empleados e INNER JOIN puestos p ON e.id_puesto=p.id_puesto");
    $empleados = [];
    while ($row = $res->fetch_assoc()) {
        $empleados[] = $row;
    }
    echo json_encode($empleados);
}

if ($accion == "crear") {
    $conexion->query("INSERT INTO empleados(codigo, nombres, apellidos, direccion, telefono, nacimiento, id_puesto) 
    VALUES('{$_POST['codigo']}', '{$_POST['nombres']}', '{$_POST['apellidos']}', '{$_POST['direccion']}', '{$_POST['telefono']}', '{$_POST['nacimiento']}', '{$_POST['puesto']}')");
}

if ($accion == "actualizar") {
    $conexion->query("UPDATE empleados SET 
        codigo='{$_POST['codigo']}',
        nombres='{$_POST['nombres']}',
        apellidos='{$_POST['apellidos']}',
        direccion='{$_POST['direccion']}',
        telefono='{$_POST['telefono']}',
        nacimiento='{$_POST['nacimiento']}',
        id_puesto='{$_POST['puesto']}'
        WHERE id_empleado='{$_POST['id_empleado']}'");
}

if ($accion == "borrar") {
    $conexion->query("DELETE FROM empleados WHERE id_empleado='{$_POST['id_empleado']}'");
}
?>
