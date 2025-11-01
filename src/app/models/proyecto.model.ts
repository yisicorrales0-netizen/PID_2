export interface Proyecto {
  id?: number;
  nombre: string;
  descripcion: string;
  objetivos: string;
  estado: string;
  tipo: string;
  fecha_inicio: string;
  fecha_fin: string;
  avance?: number;
  miembros?: any[];
  tareas?: any[];
  etiquetas?: string[];
  presupuesto?: number;
  prioridad?: string;
  cliente?: string;
  lider?: string;
  recursos?: string[];
  documentos?: string[];
  notas?: string;
  fecha_creacion?: string;
  fecha_actualizacion?: string;
} 