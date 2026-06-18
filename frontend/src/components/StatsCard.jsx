import "../styles/StatsCard.css"

export default function StatsCard({titulo, valor}){
    return(
        <div className="card">
            <h1>{titulo}</h1>
            <p>{valor}</p>
        </div>
    )
}