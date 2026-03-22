const express = require('express');
const hbs = require('hbs');
const path = require('path');

const app = express();
const port = 3000;

// archivos estáticos
app.use(express.static(path.join(__dirname, 'public')));

// motor de vistas
app.set('view engine', 'hbs');
app.set('views', path.join(__dirname, 'src', 'views'));

// registro de parciales
hbs.registerPartials(path.join(__dirname, 'src', 'partials'));

// helper
hbs.registerHelper('priorityClass', function (priority) {
  if (priority === 'alta') {
    return 'priority-high';
  } else if (priority === 'media') {
    return 'priority-medium';
  } else {
    return 'priority-low';
  }
});

// ruta perfil
app.get('/perfil', (req, res) => {
  res.render('perfil', {
    nombre: 'Ana',
    profesion: 'Desarrolladora Web'
  });
});

// ruta dashboard
app.get('/dashboard', (req, res) => {
  const data = {
    user: {
      name: 'Carlos',
      isAdmin: true
    },
    projects: [
      {
        name: 'API Gateway',
        isCompleted: false,
        tasks: [
          { description: 'Diseñar endpoints', priority: 'alta' },
          { description: 'Implementar JWT', priority: 'alta' },
          { description: 'Crear documentación', priority: 'media' }
        ]
      },
      {
        name: 'Refactor del Frontend',
        isCompleted: true,
        tasks: [
          { description: 'Migrar a React 18', priority: 'baja' },
          { description: 'Actualizar dependencias', priority: 'baja' }
        ]
      },
      {
        name: 'Base de Datos',
        isCompleted: false,
        tasks: []
      }
    ]
  };

  res.render('dashboard', data);
});

app.listen(port, () => {
  console.log(`Servidor corriendo en http://localhost:${port}`);
});