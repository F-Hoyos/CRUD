const fechaHoy = new Date();
const opciones = { day: '2-digit', month: '2-digit', year: 'numeric' };
document.getElementById('fecha').textContent = fechaHoy.toLocaleDateString('es-ES', opciones);


let libros = JSON.parse(localStorage.getItem('libros')) || [];

function guardarLibros() {
    localStorage.setItem('libros', JSON.stringify(libros));
}

function mostrarLibros() {
    const lista = document.getElementById('listaLibros');
    lista.innerHTML = '';

    libros.forEach((libro, index) => {
        const div = document.createElement('div');
        div.className = 'card';
        div.innerHTML = `
            <span>${libro.titulo} - ${libro.autor} - Estado: ${libro.estado}</span>
            <div class="actions">
                <i class="fa-solid fa-pencil" title="Editar"></i>
                <i class="fa-solid fa-rotate" title="Cambiar estado"></i>
                <i class="fa-solid fa-trash" title="Eliminar"></i>
            </div>
        `;

        const icons = div.querySelectorAll('i');
        icons[0].addEventListener('click', () => editarLibro(index));
        icons[1].addEventListener('click', () => cambiarEstadoLibro(index));
        icons[2].addEventListener('click', () => eliminarLibro(index));

        lista.appendChild(div);
    });
}

function agregarLibro() {
    const titulo = document.getElementById('tituloLibro').value.trim();
    const autor = document.getElementById('autorLibro').value.trim();

    if (titulo === '' || autor === '') {
        alert('Por favor completa todos los campos');
        return;
    }

    const nuevoLibro = {
        titulo: titulo,
        autor: autor,
        estado: 'Disponible'
    };

    libros.push(nuevoLibro);
    guardarLibros();
    mostrarLibros();

    document.getElementById('tituloLibro').value = '';
    document.getElementById('autorLibro').value = '';
}

function editarLibro(index) {
    const libro = libros[index];
    const nuevoTitulo = prompt('Nuevo título:', libro.titulo);
    if (nuevoTitulo === null) return;
    const nuevoAutor = prompt('Nuevo autor:', libro.autor);
    if (nuevoAutor === null) return;

    libro.titulo = nuevoTitulo.trim() || libro.titulo;
    libro.autor = nuevoAutor.trim() || libro.autor;
    guardarLibros();
    mostrarLibros();
}

function cambiarEstadoLibro(index) {
    libros[index].estado = libros[index].estado === 'Disponible' ? 'Prestado' : 'Disponible';
    guardarLibros();
    mostrarLibros();
}

function eliminarLibro(index) {
    if (confirm('¿Deseas eliminar este libro?')) {
        libros.splice(index, 1);
        guardarLibros();
        mostrarLibros();
    }
}

let lectores = JSON.parse(localStorage.getItem('lectores')) || [];

function guardarLectores() {
    localStorage.setItem('lectores', JSON.stringify(lectores));
}

function mostrarLectores() {
    const lista = document.getElementById('listaLectores');
    lista.innerHTML = '';

    lectores.forEach((lector, index) => {
        const div = document.createElement('div');
        div.className = 'card';
        div.innerHTML = `
            <span>${lector.nombre} - ${lector.tipo} - Estado: ${lector.estado}</span>
            <div class="actions">
                <i class="fa-solid fa-pencil" title="Editar"></i>
                <i class="fa-solid fa-rotate" title="Cambiar estado"></i>
                <i class="fa-solid fa-trash" title="Eliminar"></i>
            </div>
        `;

        const icons = div.querySelectorAll('i');
        icons[0].addEventListener('click', () => editarLector(index));
        icons[1].addEventListener('click', () => cambiarEstadoLector(index));
        icons[2].addEventListener('click', () => eliminarLector(index));

        lista.appendChild(div);
    });
}

function agregarLector() {
    const nombre = document.getElementById('nombreLector').value.trim();
    const tipo = document.getElementById('tipoLector').value.trim();

    if (nombre === '' || tipo === '') {
        alert('Por favor completa todos los campos');
        return;
    }

    const nuevoLector = {
        nombre: nombre,
        tipo: tipo,
        estado: 'Activo'
    };

    lectores.push(nuevoLector);
    guardarLectores();
    mostrarLectores();

    document.getElementById('nombreLector').value = '';
    document.getElementById('tipoLector').value = '';
}

function editarLector(index) {
    const lector = lectores[index];
    const nuevoNombre = prompt('Nuevo nombre:', lector.nombre);
    if (nuevoNombre === null) return;
    const nuevoTipo = prompt('Nuevo tipo:', lector.tipo);
    if (nuevoTipo === null) return;

    lector.nombre = nuevoNombre.trim() || lector.nombre;
    lector.tipo = nuevoTipo.trim() || lector.tipo;
    guardarLectores();
    mostrarLectores();
}

function cambiarEstadoLector(index) {
    lectores[index].estado = lectores[index].estado === 'Activo' ? 'Inactivo' : 'Activo';
    guardarLectores();
    mostrarLectores();
}

function eliminarLector(index) {
    if (confirm('¿Deseas eliminar este lector?')) {
        lectores.splice(index, 1);
        guardarLectores();
        mostrarLectores();
    }
}

mostrarLibros();
mostrarLectores();
