import './index.css';

export default function ButtonMenuHome({icon, desc}){
    return(
        <div className="homeButton">
            <img src={`/assets/icons/${icon}.svg`} alt="icon" />
            <ip className="desc">{desc}</ip>
        </div>
    )
}