import { useEffect, useState } from "react";
import axios from 'axios';

import ShortPonyCard from "./ShortPonyCard";
import InfoShortCard from "./InfoShortCard";

import '../styles/Home.css';


export default function Home() {
    const [ponies, setPonies] = useState([]);
    const [kinds, setKinds] = useState([]);
    
    useEffect(() => {
        async function loadPonies() {
            try{
                const response = await axios.get('https://ponyapi.net/v1/character/all');
                setPonies(response.data.data);
            }
            catch(error){
                console.log('Loading ponies error: ', error);
            }
        }

        async function loadAllKinds() {
            try{
                const response = await axios.get('https://ponyapi.net/v1/kind/all');
                setKinds(response.data.data);
            } catch(error){
                console.log('Loading kinds error: ', error);
            }
        }

        loadPonies();
        loadAllKinds();
    }, []);



    
    return (
        <div className="home">
            <h1>All characters</h1>
            <div className="pony-grid">
                {ponies.map((pony) => (
                    <ShortPonyCard 
                        key={pony.id}
                        name={pony.name}
                        image={pony.image?.[0]}
                        kinds={pony.kind}
                    />
                ))}
            </div>
            <h1 style={{marginTop:'15px'}}>Some extra info about types</h1>
            <div className="kinds-grid">
                {kinds.map((kind) => (
                    <InfoShortCard
                        key={kind.id}
                        name={kind.name}
                        url={kind.url}
                    />
                ))}
            </div>
        </div>
    );
}