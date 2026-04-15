type caloriesDisplayProps = {
    calories: number,
    text: string
}


export default function CalorieDisplay({calories, text}: caloriesDisplayProps) {
    return (
        <p className="text-white text-xl my-10 text-center font-bold grid grid-cols-1 gap-3">
            <span className="font-black text-6xl ">{calories}</span>
            {text}
        </p>
    )
}
