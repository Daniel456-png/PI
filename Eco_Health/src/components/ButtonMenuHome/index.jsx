import './index.css';

export default function ButtonMenuHome({icon, desc, route}){
    return(
        <div className="homeButton" onClick={()=>{window.location.href = `${route}`;}}>
            <img src={`/assets/icons/${icon}.svg`} alt="icon" />
            <p className="desc">{desc}</p>
        </div>
    )
}