const formulario = document.getElementById("formulario");

const tabla = document.getElementById("tabla-productos");

formulario.addEventListener("submit", async (e) => {
    e.preventDefault();
    console.log("Formulario enviado");
    console.log(e);
    let producto = {
        "nombres": e.target[0].value,
        "descripcion": e.target[1].value,
        "precio": e.target[2].value,
        "stock": e.target[3].value
    }

    await agregarProducto(producto);
    e.target.reset();
    obtenerProductos();
}
)

const obtenerProductos = async () => {

    tabla.innerHTML = "";
    let result = await fetch("http://localhost:8099/productos")

    let productos = await result.json();
    for (let producto of productos) {
        console.log(producto);
        const botonEliminar = document.createElement("button");
        botonEliminar.innerText = "Eliminar";
        botonEliminar.style.marginLeft = "8px";
        botonEliminar.onclick = () => eliminar(producto.id);

        // Estado visual
        let estado = "";
        let claseEstado = "";
        if (producto.stock > 10) {
            estado = "En stock";
            claseEstado = "estado en-stock";
        } else if (producto.stock > 0) {
            estado = "Stock bajo";
            claseEstado = "estado stock-bajo";
        } else {
            estado = "Sin stock";
            claseEstado = "estado sin-stock";
        }

        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${producto.id}</td>
            <td>${producto.nombres}</td>
            <td>${producto.descripcion}</td>
            <td>${producto.precio} COP</td>
            <td>${producto.stock}</td>
            <td><span class="${claseEstado}">${estado}</span></td>
            <td>${producto.fechaCreacion ? producto.fechaCreacion : ""}</td>
            <td>${producto.fechaActualizacion ? producto.fechaActualizacion : ""}</td>
        `;
        const tdAcciones = document.createElement("td");
        tdAcciones.appendChild(botonEliminar);
        tr.appendChild(tdAcciones);
        tabla.appendChild(tr);
        
    }
}

const eliminar = async (id) => {
    await fetch(`http://localhost:8099/productos/${id}`, {
        method: "DELETE"
    });
    await obtenerProductos();
}

obtenerProductos();


const agregarProducto = async (producto) => {
    let result = await fetch("http://localhost:8099/productos/crear", {
        method: "POST",
        body: JSON.stringify(producto),
        headers: { "Content-Type": "application/json"}});

    console.log(await result.json());


}
