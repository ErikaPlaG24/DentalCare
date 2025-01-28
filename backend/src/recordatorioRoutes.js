const express = require('express'); // require- quieero que mandes llamar la biblioteca
const port = '3000';
const app = express(); // estamos haciendo una instancia, instanciando la bibliteca que se importa'express'
const { program } = require( 'commander' );

program
    .option('--dev', 'Modo Desarrollo')
    .option('--qa', 'Modo QA')
    .option('--production', 'Modo produccion')
    .option('--generate-password <length>', 'Generar una contraseña')
app.get('/', (req, res)=> {
    res.send('hOLA');
});

app.get('/admin', (req, res)=> {
    res.send('Holi ADMIN');
});

app.listen(port, () =>{
    console.log('Servidor corriendo en http://localhost:${port}');
});

/**app.get('/generatePassword', (req, res)=> {
    let abc= abc.length
    function password(length){
        for(i=0; i<= length;i++){

        }
    }
});*/
