export interface Ticket {
    id: string,
    producto: string,
    descripcion: string
    // estado: 'Abierto' | 'En progreso' | 'Pendiente' | 'Resuelto' | 'Cerrado'
    estado: string

    notaCierre: string | null
    fechaCreacion: string // ISO date string
    fechaUltimaActualizacion: string // ISO date string
    usuario: string,
    email: string,
    telefono: string
}



