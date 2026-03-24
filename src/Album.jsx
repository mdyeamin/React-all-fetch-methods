import React from 'react';

const Album = ({album}) => {
    
    const {title} = album
    
    return (
        <div>
            <h4>Album: {title}</h4>
        </div>
    );
};

export default Album;