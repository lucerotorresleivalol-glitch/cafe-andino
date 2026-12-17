// Validación de los formularios de contacto.html
document.addEventListener('DOMContentLoaded', () => {

  // Deja elegidos el motivo y el producto que vienen en la dirección
  const datos = new URLSearchParams(window.location.search);
  ['motivo', 'producto'].forEach((campo) => {
    const lista = document.getElementById(campo);
    const existe = [...lista.options].some((opcion) => opcion.value === datos.get(campo));
    if (existe) lista.value = datos.get(campo);
  });

  // La visita se agenda desde mañana y de lunes a viernes
  const fecha = document.getElementById('visitaFecha');
  const manana = new Date();
  manana.setDate(manana.getDate() + 1);
  fecha.min = [
    manana.getFullYear(),
    String(manana.getMonth() + 1).padStart(2, '0'),
    String(manana.getDate()).padStart(2, '0')
  ].join('-');

  fecha.addEventListener('input', () => {
    const dia = new Date(fecha.value + 'T00:00').getDay();
    fecha.setCustomValidity(dia === 0 || dia === 6 ? 'Solo de lunes a viernes' : '');
  });

  document.querySelectorAll('.formulario-andino').forEach((formulario) => {
    const aviso = formulario.querySelector('.aviso');

    formulario.addEventListener('submit', (evento) => {
      evento.preventDefault();
      aviso.classList.add('d-none');

      if (!formulario.checkValidity()) {
        formulario.classList.add('was-validated');
        formulario.querySelector(':invalid').focus();
        return;
      }

      // Sitio de demostración: los datos no se envían a ningún servidor
      formulario.reset();
      formulario.classList.remove('was-validated');
      aviso.classList.remove('d-none');
    });
  });
});
