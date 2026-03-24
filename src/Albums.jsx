import React, { useEffect, useState } from 'react';
import Album from './Album';

const Albums = () => {
    const [albums, setAlbums] = useState([])
    useEffect(()=>{
     fetch("https://jsonplaceholder.typicode.com/albums")
        .then(res=>res.json())
        .then(data=>setAlbums(data))
    },[])

    
    return (
        <div>
            <h2>Albums: </h2>
            {
                albums.slice(25,30).map(album=>(
                    <Album key={album.id} album={album}/>
                ))
          
                
            }
        </div>
    );
};

export default Albums;