import '../styles/InfoShortCard.css';

export default function InfoShortCard({name, url}){
    return(
         <div className="info-short-card">
            <h3 className="info-short-card-name">{name}</h3>
            {url !== null ? (
                <a href={url} className="info-short-card-url">Click to see more info</a>
            ) : (
                <p>We will add this info soon....</p>
            )}
        </div>
    );
   
}