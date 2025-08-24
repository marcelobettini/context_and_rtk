import { useForm, type SubmitHandler } from 'react-hook-form'
import './NewTicket.css'
import { useAppDispatch, useAppSelector } from '../../../app/hooks'
import type { Ticket } from '../../../types'
import {
    addTicket,
    selectTicketsLoading,
    selectTicketsError,
    clearError
} from '../../ticketsSlice'
import { useEffect } from 'react'
import { useNavigate } from 'react-router'

type Inputs = {
    productName: string
    issue: string
    userName: string
    userEmail: string
    phone: string
}

function NewTicket() {
    const dispatch = useAppDispatch()
    const navigate = useNavigate()

    // Obtener estado de loading y error del store
    const loading = useAppSelector(selectTicketsLoading)
    const error = useAppSelector(selectTicketsError)

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitSuccessful },
    } = useForm<Inputs>()

    // Limpiar errores cuando el componente se monta o cuando se limpia el formulario
    useEffect(() => {
        if (error) {
            dispatch(clearError())
        }
    }, [dispatch])

    // Reset del formulario después de envío exitoso
    useEffect(() => {
        if (isSubmitSuccessful && !error && !loading) {
            reset()
            navigate("/ticket")
        }
    }, [isSubmitSuccessful, error, loading, reset])

    const onSubmit: SubmitHandler<Inputs> = async (data) => {
        // Limpiar errores previos
        dispatch(clearError())

        const now = new Date().toLocaleDateString()
        const newTicket: Ticket = {
            id: crypto.randomUUID(),
            producto: data.productName,
            descripcion: data.issue,
            estado: 'Abierto',
            notaCierre: null,
            fechaCreacion: now,
            fechaUltimaActualizacion: now,
            usuario: data.userName,
            email: data.userEmail,
            telefono: data.phone || ""
        }

        try {
            // Usar unwrap() para manejar el resultado como promesa
            const result = await dispatch(addTicket(newTicket)).unwrap()
            console.log('Ticket creado exitosamente:', result)

            // El reset se maneja en el useEffect
        } catch (error) {
            // El error ya está en el state, pero podemos hacer algo adicional aquí
            console.error('Error al crear ticket:', error)
        }
    }

    return (
        <div className="new-ticket-container">
            <form className="new-ticket-form" onSubmit={handleSubmit(onSubmit)}>

                {/* Mostrar error global del thunk */}
                {error && (
                    <div className="error-banner" style={{
                        backgroundColor: '#fee',
                        border: '1px solid #f00',
                        borderRadius: '4px',
                        padding: '10px',
                        marginBottom: '20px',
                        color: '#c00'
                    }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <span>{error}</span>
                            <button
                                type="button"
                                onClick={() => dispatch(clearError())}
                                style={{
                                    background: 'none',
                                    border: 'none',
                                    color: '#c00',
                                    cursor: 'pointer',
                                    fontSize: '16px'
                                }}
                            >
                                ✕
                            </button>
                        </div>
                    </div>
                )}

                {/* Indicador de loading */}
                {loading && (
                    <div className="loading-indicator" style={{
                        backgroundColor: '#e3f2fd',
                        border: '1px solid #2196f3',
                        borderRadius: '4px',
                        padding: '10px',
                        marginBottom: '20px',
                        color: '#1976d2',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px'
                    }}>
                        <div style={{
                            width: '16px',
                            height: '16px',
                            border: '2px solid #1976d2',
                            borderTop: '2px solid transparent',
                            borderRadius: '50%',
                            animation: 'spin 1s linear infinite'
                        }}></div>
                        <span>Creando ticket...</span>
                    </div>
                )}

                <div className='control-group'>
                    <label htmlFor="productName">Producto:</label>
                    <input
                        type="text"
                        id="productName"
                        disabled={loading}
                        {...register("productName", {
                            required: {
                                value: true,
                                message: "Nombre de producto es requerido",
                            },
                            maxLength: {
                                value: 20,
                                message: "Nombre de producto no puede exceder 20 caracteres",
                            },
                            minLength: {
                                value: 2,
                                message: "Nombre de producto debe tener al menos 2 caracteres",
                            },
                        })}
                    />
                    {errors.productName && <span className="error">{errors.productName.message}</span>}
                </div>

                <div className='control-group'>
                    <label htmlFor="issue">Problema:</label>
                    <textarea
                        id="issue"
                        disabled={loading}
                        {...register("issue", {
                            required: {
                                value: true,
                                message: "Descripción del problema es requerida",
                            },
                            minLength: {
                                value: 16,
                                message: "Descripción del problema debe tener al menos 16 caracteres",
                            },
                        })}
                    ></textarea>
                    {errors.issue && <span className="error">{errors.issue.message}</span>}
                </div>

                <div className='control-group'>
                    <label htmlFor="userName">Nombre usuario:</label>
                    <input
                        type="text"
                        id="userName"
                        autoComplete='username'
                        disabled={loading}
                        {...register("userName", {
                            required: {
                                value: true,
                                message: "Nombre de usuario es requerido",
                            },
                            maxLength: {
                                value: 25,
                                message: "Nombre de usuario no puede exceder 25 caracteres",
                            },
                            minLength: {
                                value: 7,
                                message: "Nombre de usuario debe tener al menos 7 caracteres",
                            },
                        })}
                    />
                    {errors.userName && <span className="error">{errors.userName.message}</span>}
                </div>

                <div className='control-group'>
                    <label htmlFor="userEmail">Email:</label>
                    <input
                        type="email"
                        id="userEmail"
                        disabled={loading}
                        {...register("userEmail", {
                            required: {
                                value: true,
                                message: "Email es requerido",
                            },
                            pattern: {
                                value: /^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$/,
                                message: "Email no es válido",
                            },
                        })}
                    />
                    {errors.userEmail && <span className="error">{errors.userEmail.message}</span>}
                </div>

                <div className='control-group'>
                    <label htmlFor="phone">Teléfono:</label>
                    <input
                        type="tel"
                        id="phone"
                        autoComplete='tel'
                        disabled={loading}
                        {...register("phone", {
                            pattern: {
                                value: /^[0-9]{10}$/,
                                message: "Teléfono no es válido",
                            },
                        })}
                    />
                    {errors.phone && <span className="error">{errors.phone.message}</span>}
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    style={{
                        opacity: loading ? 0.6 : 1,
                        cursor: loading ? 'not-allowed' : 'pointer'
                    }}
                >
                    {loading ? 'Creando...' : 'Crear'}
                </button>
            </form>


        </div>
    )
}

export default NewTicket