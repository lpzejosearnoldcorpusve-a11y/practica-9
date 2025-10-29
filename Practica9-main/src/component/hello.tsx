import React from 'react';
import {Entity} from 'aframe-react';


interface HelloProps {
    name?: string;
}
const Hello:React.FC<HelloProps> = ({name}) => {
    return (
    <Entity 
    text = {{

         value:`Hola ${name}` ,
            align:  'center',
            color : 'black',
            width : 6

    }}
    position = {{x:0, y:2, z:-3}}

    />

    );

};
export default Hello;