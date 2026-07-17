const datos = {
    metricas: [
        { titulo: "Alumnos", valor: "1,248" },
        { titulo: "Cursos", valor: "8" },
        { titulo: "Asistencia", valor: "94.2%" },
        { titulo: "Tareas", valor: "24" }
    ],
    tareas: [
        { titulo: "Proyecto Final", limite: "Hoy", prog: "42/45" },
        { titulo: "Ensayo Crítico", limite: "Mañana", prog: "12/40" }
    ]
};

function render() {
    const container = document.getElementById('metrics');
    container.innerHTML = datos.metricas.map(m => `
        <div class="card">
            <small>${m.titulo}</small>
            <h3>${m.valor}</h3>
        </div>
    `).join('');

    const tbody = document.querySelector('#task-table tbody');
    tbody.innerHTML = datos.tareas.map(t => `
        <tr><td>${t.titulo}</td><td>${t.limite}</td><td>${t.prog}</td></tr>
    `).join('');
}

document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        document.querySelector('.nav-btn.active').classList.remove('active');
        e.currentTarget.classList.add('active');
        const sectionId = e.currentTarget.dataset.section;
        document.querySelectorAll('.section').forEach(sec => {
            sec.style.display = sec.id === sectionId ? 'block' : 'none';
        });
    });
});

render();