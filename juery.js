
$(document).ready(function(){

    $('#form-agregar').submit(function(e){
        e.preventDefault();
        var nombre = $('#nombre').val().trim();
        var edad = $('#edad').val().trim();
        var telefono = $('#telefono').val().trim();
        var direccion = $('#direccion').val().trim();
        if(nombre && edad && telefono && direccion){
            var nuevaFila = `<tr>
                <td>${nombre}</td>
                <td>${edad}</td>
                <td>${telefono}</td>
                <td>${direccion}</td>
                <td class="text-center">
                    <button class="btn btn-danger btn-sm btnEliminar">
                        <i class="fa fa-trash"></i> Eliminar
                    </button>
                </td>
            </tr>`;
            $('#tablaDatos tbody').append(nuevaFila);
            $('#form-agregar')[0].reset(); 
        }
    });


    $('#tablaDatos').on('click', '.btnEliminar', function(){
        $(this).closest('tr').remove();
    });
});
