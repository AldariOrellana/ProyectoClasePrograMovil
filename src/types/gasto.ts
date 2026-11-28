export type Categoria = 'comida' | 'transporte' | 'ocio' | 'estudio';

export type FiltroCategoria = 'todas' | Categoria;

export type Gasto = {
  id: number;
  descripcion: string;
  categoria: Categoria;
  monto: number;
  pagado: boolean;
};

export type GastoEliminado = {
  gasto: Gasto;
  posicion: number;
};