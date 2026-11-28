import { Gasto } from '../types/gasto';

export const gastosIniciales: Gasto[] = [
  {
    id: 1,
    descripcion: 'Almuerzo en cafetería',
    categoria: 'comida',
    monto: 120,
    pagado: true,
  },
  {
    id: 2,
    descripcion: 'Bus de la semana',
    categoria: 'transporte',
    monto: 150,
    pagado: true,
  },
  {
    id: 3,
    descripcion: 'Impresión de proyecto',
    categoria: 'estudio',
    monto: 85,
    pagado: false,
  },
  {
    id: 4,
    descripcion: 'Cine con amigos',
    categoria: 'ocio',
    monto: 180,
    pagado: false,
  },
  {
    id: 5,
    descripcion: 'Libro de cálculo',
    categoria: 'estudio',
    monto: 450,
    pagado: false,
  },
  {
    id: 6,
    descripcion: 'Taxi de regreso',
    categoria: 'transporte',
    monto: 90,
    pagado: true,
  },
  {
    id: 7,
    descripcion: 'Cena',
    categoria: 'comida',
    monto: 140,
    pagado: false,
  },
  {
    id: 8,
    descripcion: 'Suscripción de música',
    categoria: 'ocio',
    monto: 99,
    pagado: true,
  },
];