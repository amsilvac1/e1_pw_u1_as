function agregar() {
  const nombre = document.getElementById('nombre').value
  const apellido = document.getElementById('apellido').value

  const tablaBody = document.getElementById('tablaBody')

  const nuevaFila = document.createElement('tr')
  nuevaFila.innerHTML = `
        <td>${nombre}</td>
        <td>${apellido}</td>
    `

  tablaBody.appendChild(nuevaFila)

  document.getElementById('nombre').value = ''
  document.getElementById('apellido').value = ''
}
