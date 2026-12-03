import '../styles/ShortPonyCard.css';

export default function ShortPonyCard({ name, image, kinds }) {
    return (
        <div className="short-pony-card">
            <img src={image} alt={name} className="short-pony-image" />
            <h3 className="short-pony-name">{name}</h3>
            <p className="short-pony-kind">{kinds ? kinds.join(', ') : ''}</p>
        </div>
    );
}