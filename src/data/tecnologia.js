/**
 * Lo técnico, mostrado y no explicado: una frase corta y los logos. El detalle
 * para quien programa vive en cada proyecto (`tecnico` en projects.js).
 * Todo sale del código de los proyectos: antes de sumar algo acá, tiene que
 * existir en uno de ellos.
 */

// Las capas de la maqueta que se desarma, de arriba hacia abajo
export const CAPAS = [
  {
    id: 'pantalla',
    nombre: 'La pantalla',
    frase: 'Abre rápido y se entiende sin instrucciones.',
    usa: ['React', 'Vite'],
  },
  {
    id: 'servidor',
    nombre: 'El servidor',
    frase: 'Tocan dos veces «cobrar» y se cobra una sola.',
    usa: ['Node', 'Express', 'TypeScript', 'Socket.IO'],
  },
  {
    id: 'datos',
    nombre: 'Los datos',
    frase: 'Hoy subís un precio y la venta de ayer no cambia.',
    usa: ['MySQL', 'PostgreSQL', 'MariaDB', 'Prisma'],
  },
  {
    id: 'seguridad',
    nombre: 'La seguridad',
    frase: 'Cada persona ve solamente lo que le toca.',
    usa: ['JWT', 'Zod'],
  },
]

// El pipeline de KinesioGest (.github/workflows/ci.yml, k8s/ y terraform/)
export const REPO_DEVOPS = 'https://github.com/peshiito/devops-proyecto-final-pedrobaez'

export const PASOS = [
  {
    id: 'prueba',
    nombre: 'Se prueba',
    frase: '56 pruebas corren solas. Si una falla, no sigue.',
    usa: ['GitHub Actions', 'Jest'],
  },
  {
    id: 'revisa',
    nombre: 'Se revisa',
    frase: 'Se buscan fallas de seguridad en el código.',
    usa: ['CodeQL', 'npm audit'],
  },
  {
    id: 'ensaya',
    nombre: 'Se ensaya',
    frase: 'Se arma una copia, se la prueba y se la borra.',
    usa: ['Terraform', 'Kubernetes', 'OWASP ZAP'],
  },
  {
    id: 'empaqueta',
    nombre: 'Se empaqueta',
    frase: 'Queda una versión cerrada, lista para instalar.',
    usa: ['Docker'],
  },
  {
    id: 'vigila',
    nombre: 'Se vigila',
    frase: 'Llega más gente y crece solo, de 2 a 10 copias.',
    usa: ['Prometheus', 'Grafana'],
  },
]

/** El logo de cada tecnología dentro de public/tecnologias.svg. Sin logo, va solo el nombre. */
export const LOGOS = {
  React: 'react',
  Vite: 'vite',
  'React Router': 'reactrouter',
  'Framer Motion': 'framer',
  'CSS propio': 'css',
  Node: 'node',
  Express: 'express',
  TypeScript: 'typescript',
  MySQL: 'mysql',
  MariaDB: 'mariadb',
  PostgreSQL: 'postgresql',
  Prisma: 'prisma',
  'Socket.IO': 'socketio',
  Docker: 'docker',
  'Chart.js': 'chartjs',
  JWT: 'jwt',
  Zod: 'zod',
  Jest: 'jest',
  'GitHub Actions': 'actions',
  CodeQL: 'github',
  'npm audit': 'npm',
  Terraform: 'terraform',
  Kubernetes: 'kubernetes',
  'OWASP ZAP': 'zap',
  Prometheus: 'prometheus',
  Grafana: 'grafana',
}

/** Para qué sirve cada tecnología del `stack` de un proyecto. */
export const PARA_QUE = {
  React: 'Arma las pantallas',
  Vite: 'Hace que cargue rápido',
  'React Router': 'Una dirección por página',
  Wouter: 'Una dirección por página',
  'CSS propio': 'Diseño a mano, sin plantilla',
  'Framer Motion': 'Las animaciones',
  Node: 'Ejecuta el servidor',
  Express: 'Recibe y responde pedidos',
  TypeScript: 'Detecta errores antes',
  MySQL: 'Guarda la información',
  MariaDB: 'Guarda la información',
  Prisma: 'Conecta código y base',
  'Socket.IO': 'Cambios al instante',
  Docker: 'Funciona igual en todos lados',
  'Chart.js': 'Los gráficos del panel',
  Groq: 'Ejecuta la IA',
}
