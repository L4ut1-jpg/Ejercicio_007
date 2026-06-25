// ========================================================
// 1. INTERFACES (Estructuras de datos obligatorias)
// ========================================================
//en esta parte definís algo asi como el molde de los objetos en cuestión.
interface Libro {
    titulo: string;
    autor: string;
    isbn: string;
    fechaPrestamo: string;
    fechaDevolucionPrevista: string;
    tipoUsuario: "estudiante" | "profesor" | "general";
}

interface ReporteMulta {
    titulo: string;
    diasRetraso: number;
    multa: number;
    tipoUsuario: string;
}

// ========================================================
// 2. FUNCIONES LÓGICAS (Las máquinas del sistema)
// ========================================================

// esta parte no llegue a comprender del todo profe
function calcularDiasRetraso(fechaDevolucionPrevista: string, fechaActual: string): number {
    const fechaPrevista = new Date(fechaDevolucionPrevista);
    const fechaHoy = new Date(fechaActual);

    const diferenciaMs = fechaHoy.getTime() - fechaPrevista.getTime();

    // Si el resultado es negativo, no hay retraso
    if (diferenciaMs <= 0) {
        return 0;
    }

    // Convertimos milisegundos a días
    return Math.ceil(diferenciaMs / (1000 * 60 * 60 * 24));
}

// En esta funcion estaria calculando la multa y definiendo parte de la estructura
//que utiliza la funcion, y dependiendo del rol de la persona se define el monto
function calcularMulta(diasRetraso: number, tipoUsuario: string): number {
    if (diasRetraso === 0) {
        return 0;
    }

    if (tipoUsuario === "estudiante") {
        return diasRetraso * 50;
    } else if (tipoUsuario === "profesor") {
        return diasRetraso * 30;
    } else {
        return diasRetraso * 100; // Público general
    }
}

// Esta seria la parte del array donde se meten todos los libros dentro algo como una lista.
// No llegue a comprenderlo del todo, pero se supone que te devuelve el reporte.
function procesarBiblioteca(libros: Libro[], fechaActual: string): ReporteMulta[] {
    const reportes: ReporteMulta[] = [];

    libros.forEach((libro) => {
        const dias = calcularDiasRetraso(libro.fechaDevolucionPrevista, fechaActual);
        const plataMulta = calcularMulta(dias, libro.tipoUsuario);

        // Creamos el objeto del reporte respetando la interfaz ReporteMulta
        const nuevoReporte: ReporteMulta = {
            titulo: libro.titulo,
            diasRetraso: dias,
            multa: plataMulta,
            tipoUsuario: libro.tipoUsuario
        };

        reportes.push(nuevoReporte);
    });

    return reportes;
}

// ========================================================
// 3. DATOS DE PRUEBA 
// ========================================================
//Definimos los libros, el autor, titulo, año, etc.
const librosEnPrestamo: Libro[] = [
    {
        titulo: "Cien años de soledad",
        autor: "Gabriel García Márquez",
        isbn: "978-3-16-148410-0",
        fechaPrestamo: "2024-06-01",
        fechaDevolucionPrevista: "2024-06-20",
        tipoUsuario: "estudiante"
    },
    {
        titulo: "El Aleph",
        autor: "Jorge Luis Borges",
        isbn: "978-0-14-118381-7",
        fechaPrestamo: "2024-05-15",
        fechaDevolucionPrevista: "2024-06-01",
        tipoUsuario: "estudiante"
    },
    {
        titulo: "Rayuela",
        autor: "Julio Cortázar",
        isbn: "978-84-376-0494-7",
        fechaPrestamo: "2024-05-20",
        fechaDevolucionPrevista: "2024-06-10",
        tipoUsuario: "profesor"
    },
    {
        titulo: "Martín Fierro",
        autor: "José Hernández",
        isbn: "978-950-03-9621-8",
        fechaPrestamo: "2024-05-25",
        fechaDevolucionPrevista: "2024-06-05",
        tipoUsuario: "general"
    }
];

// Fecha de control fijada por el ejercicio
const fechaHoy = "2024-06-15";

// ========================================================
// 4. GENERAR EL REPORTE (Lo que se va a ver en la terminal)
// ========================================================

// Ejecutamos el proceso general de la biblioteca
//no lo llegue a comprender
const listaDeReportes = procesarBiblioteca(librosEnPrestamo, fechaHoy);

let totalMultas = 0;
let librosConRetrasoContador = 0;

console.log("=======================================");
console.log("REPORTE DE BIBLIOTECA");
console.log("=======================================");

listaDeReportes.forEach((reporte) => {
    // Buscamos el autor original para mostrarlo en el reporte
    const libroOriginal = librosEnPrestamo.find(l => l.titulo === reporte.titulo);
    
    console.log("Libro: " + reporte.titulo);
    console.log("Autor: " + (libroOriginal ? libroOriginal.autor : "Desconocido"));
    console.log("Usuario: " + reporte.tipoUsuario.toUpperCase());
    
    if (reporte.diasRetraso > 0) {
        console.log("Estado: Con retraso (" + reporte.diasRetraso + " días)");
        librosConRetrasoContador++;
    } else {
        console.log("Estado: Sin retraso");
    }
    
    console.log("Multa: $" + reporte.multa);
    console.log("---------------------------------------");
    
    // Sumamos la multa al total de la biblioteca
    totalMultas += reporte.multa;
});

console.log("TOTAL DE MULTAS: $" + totalMultas);
console.log("LIBROS CON RETRASO: " + librosConRetrasoContador + " de " + librosEnPrestamo.length);
console.log("=======================================");
//si me pudiera explicar esto profe con mas detalle, se lo agradezco.