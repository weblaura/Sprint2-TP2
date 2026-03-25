import mongoose from'mongoose';

mongoose.connect('mongodb+srv://grupo-25:grupo-25@cluster0.blryo.mongodb.net/NodeMod3Cohorte5')
.then(() => console.log('Conexion exitosa a MongoDB'))
.catch(error => console.error('Error al conectar a MongoDB:', error));

const superheroSchema = new mongoose.Schema( {
    nombreSuperHeroe: { type: String, required:true},
    nombreReal: { type: String, required:true},
    edad:{ type: Number, min: 0},
    planetaOrigen:{ type: String, default: 'Desconocido'},
    debilidad: [String],
    poderes: [String],
    aliados: [String],
    enemigos: [String],
    createdAt: { type: Date, default: Date.now},
       creador: String
}, {collection: 'Grupo-25'});

const SuperHero = mongoose.model('SuperHero', superheroSchema);

async function insertSuperHero() {
    const hero =new SuperHero({
        nombreSuperHeroe: 'Capa Negra',
        nombreReal: 'Juliana',
        edad:28,
        planetaOrigen:'Tierra',
        debilidad: 'Electricidad',
        poderes: ['Velocidad superior', 'invisibilidad', 'Super fuerza', 'Agilidad'],
        aliados: ['Ironman'],
        enemigos: ['Duende Verde'],
         creador: 'Laura'
    });
    await hero.save();
    console.log('Superheroe insertado:', hero);
}
insertSuperHero();



async function updateSuperHero(nombreSuperHeroe){
    const result = await SuperHero.updateOne(
        { nombreSuperHeroe: nombreSuperHeroe},
        {$set: {edad: 25}}
    );
    console.log('Resultado de la actualizacion:', result);
}
updateSuperHero('Capa Negra');


async function deleteSuperHero(nombreSuperHeroe) {
    const result = await SuperHero.deleteOne({nombreSuperHeroe: nombreSuperHeroe});
    console.log('Superheroe eliminado:', result);
}
deleteSuperHero('Capa Negra');


async function findSuperHeroes(){
    const heroes = await SuperHero.find({ planetaOrigen: 'Tierra'});
    console.log('Superheroes encontrados:', heroes);
}
findSuperHeroes();
