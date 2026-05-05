import CalorieDisplay from "./CalorieDisplay"
import { useActivity } from "../hook/useActivity"



export default function CalorieTracker() {
    const {caloriesConsumed, caloriesBurned, netCalories} = useActivity()


    return (
        <>
            <h2 className="text-4xl font-black text-white text-center">Resumen de Calorias</h2>
            <div className=" flex flex-col items-center md:flex-row md:justify-between gap-5 mt-10">
                <CalorieDisplay 
                    calories={caloriesConsumed}
                    text="Calorias Consumidas"
                />
                <CalorieDisplay 
                    calories={caloriesBurned}
                    text="Calorias Quemadas"
                />                
                <CalorieDisplay 
                    calories={netCalories}
                    text="Resultado"
                />                
            </div>
            

        </>
    )
}
