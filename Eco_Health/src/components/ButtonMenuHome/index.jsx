import './index.css';

export default function ButtonMenuHome({icon, desc}){
    return(
        <div className="homeButton">
            <img src={`/assets/icons/${icon}.svg`} alt="icon" />
            <p className="desc">{desc}</p>
        </div>
    )
}