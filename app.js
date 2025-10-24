const fetchBtn = document.getElementById('fetchBtn');
const nameEl = document.getElementById('name');

async function getName() {
  try {
    const res = await fetch('http://34.204.132.72:8000/cundapi');
    if (!res.ok) throw new Error('Error al obtener datos del backend');
    const data = await res.json();
    nameEl.textContent = `Nombre desde API: ${data.full_name}`;
  } catch (e) {
    nameEl.textContent = 'No se pudo obtener el nombre: ' + e.message;
  }
}

fetchBtn.addEventListener('click', getName);
