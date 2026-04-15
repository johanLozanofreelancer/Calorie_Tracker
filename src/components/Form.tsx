import React, { useEffect, useState, type Dispatch, } from "react"
import {v4 as uuidv4} from "uuid"
import { categories } from "../data/db"
import type { Activity } from "../types"
import type { ActivityActions, ActivityState } from "../reducers/activity-reducer"

type FormProps = {
    dispatch: Dispatch<ActivityActions>,
    state: ActivityState
}
const initialState : Activity = {
        id: uuidv4(),
        category: 1,
        name: '',
        calories: 0 
    }

export default function Form({dispatch, state}: FormProps) {
    const [activity, setActivity] = useState<Activity>(initialState)

    useEffect( () => {
        if(state.activeId) {
            const selectedActivity = state.activities.filter( stateActivity => stateActivity.id === state.activeId)[0]
            setActivity(selectedActivity)
        }   
    }, [state.activeId])

    const handleChange = (e: React.ChangeEvent<HTMLSelectElement>| React.ChangeEvent<HTMLInputElement> ) =>{
        const isNumberField = ['category', 'calories'].includes(e.target.id)
        
        setActivity({
            ...activity,
            [e.target.id] : isNumberField ? +e.target.value :e.target.value
        })
    }

    const isValidActivity = () =>  {
        const {name, calories} = activity 
        return name.trim() !== '' && calories > 0
    }

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()

        dispatch({type: 'save-activity', payload: {newActivity: activity} })
        setActivity({
            ...initialState, 
            id : uuidv4()
        })
    }
    return (
        <>
            <form 
                className=" space-y-5 bg-white shadow-2xl rounded-lg p-10 "
                onSubmit={handleSubmit}
            > 
                <div className="grid grid-cols-1 gap-3">
                    <label htmlFor="category" className="font-bold text-xl">Categoría:</label>
                    <select 
                        className="border border-slate-300 p-2 rounded-lg w-full "
                        id="category"
                        value={activity.category}
                        onChange={handleChange}
                    >
                        {categories.map (category => (
                            <option 
                                key={category.id}
                                value={category.id}
                            >
                                {category.name}
                            </option>
                        ))}
                    </select>
                </div>
                <div className="grid grid-cols-1 gap-3">
                    <label htmlFor="name" className="font-bold text-xl">Actividad: </label>                       
                    
                    <input 
                        className="border border-slate-300 p-2 round-lg"
                        id="name"
                        type="text" 
                        placeholder="Ej: Hamburguesa, Pizza, Zumos, Ejercicios, Pesas, Ensalada, Bicicleta, Correr, Cerveza"
                        value={activity.name}
                        onChange={handleChange}
                    />
                </div>
                <div className="grid grid-cols-1 gap-3">
                    <label htmlFor="calories" className="font-bold text-xl">Calorias: </label>                       
                    
                    <input 
                        className="border border-slate-300 p-2 round-lg"
                        id="calories"
                        type="number" 
                        placeholder="Calorias Ej: 300, 500, 250"
                        value={activity.calories}
                        onChange={handleChange}
                    />
                </div>
                <input 
                    type="submit"
                    className="bg-gray-800 hover:bg-gray-900 cursor pointer text-white w-full p-2 rounded-lg uppercase font-bold disabled:opacity-10" 
                    value={activity.category === 1 ? 'Guardar Comida' : 'Guardar Ejercicio'}
                    disabled={!isValidActivity()}
                />
                
                
            </form>
        </>
    )
}