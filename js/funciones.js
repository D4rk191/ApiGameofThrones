const inst = Vue.createApp({

    created(){
        this.cargarPersonajes();
    },

    data(){
        return{
            personajes: [],
            personajesFiltrados: [],
            seleccionarCategoria: 'Todos'
        }
    },

    methods:{

        cargarPersonajes(){
            axios.get("https://thronesapi.com/api/v2/Characters")
            .then(respuesta => {
                this.personajes = respuesta.data;
                this.personajesFiltrados = this.personajes;
                console.log(respuesta.data);
            })
            .catch(error => console.log(error));
        },

        filtrarPorCategoria(familia){
            this.seleccionarCategoria = familia;

            if(familia === 'Todos'){
                this.personajesFiltrados = this.personajes;
            } else {
                this.personajesFiltrados = this.personajes.filter(personaje =>
                    personaje.family === familia
                );
            }
        },

        mostrarDescripcion(personaje){
            alert(
                `Nombre: ${personaje.fullName}
Titulo: ${personaje.title}
Familia: ${personaje.family}`
            );
        }

    }

});

const app = inst.mount("#contenedor");