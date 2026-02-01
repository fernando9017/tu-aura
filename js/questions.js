// ✨ Tu Aura - Preguntas
// Cada respuesta suma puntos a diferentes auras

const QUESTIONS = [
    {
        text: "¿Qué sientes cuando entras a un lugar lleno de gente?",
        options: [
            { text: "Energía, me encanta el ambiente", auras: { naranja: 3, amarillo: 2, rojo: 1 } },
            { text: "Necesito un momento para adaptarme", auras: { azul: 2, violeta: 2, turquesa: 1 } },
            { text: "Busco a las personas con buena vibra", auras: { verde: 2, rosa: 2, dorado: 1 } },
            { text: "Prefiero observar desde lejos primero", auras: { violeta: 3, negro: 2, blanco: 1 } }
        ]
    },
    {
        text: "Cuando un amigo está pasando por algo difícil, tú...",
        options: [
            { text: "Siento su dolor como si fuera mío", auras: { rosa: 3, verde: 2, blanco: 1 } },
            { text: "Busco soluciones prácticas para ayudar", auras: { rojo: 2, naranja: 2, amarillo: 1 } },
            { text: "Le doy espacio pero estoy ahí", auras: { azul: 3, turquesa: 2, violeta: 1 } },
            { text: "Intento hacerlo reír y distraerlo", auras: { amarillo: 3, naranja: 2, rosa: 1 } }
        ]
    },
    {
        text: "¿Qué elemento te representa más?",
        options: [
            { text: "Fuego 🔥 - Pasión e intensidad", auras: { rojo: 3, naranja: 2, dorado: 1 } },
            { text: "Agua 💧 - Fluidez y profundidad", auras: { azul: 3, turquesa: 2, violeta: 1 } },
            { text: "Tierra 🌿 - Estabilidad y crecimiento", auras: { verde: 3, negro: 2, dorado: 1 } },
            { text: "Aire 🌬️ - Libertad y pensamiento", auras: { blanco: 3, amarillo: 2, turquesa: 1 } }
        ]
    },
    {
        text: "¿Cómo tomas las decisiones importantes?",
        options: [
            { text: "Sigo mi intuición sin dudar", auras: { violeta: 3, dorado: 2, blanco: 1 } },
            { text: "Analizo todo con calma", auras: { azul: 3, verde: 2, turquesa: 1 } },
            { text: "Con el corazón, lo que sienta bien", auras: { rosa: 3, amarillo: 2, naranja: 1 } },
            { text: "Decido rápido y actúo", auras: { rojo: 3, naranja: 2, negro: 1 } }
        ]
    },
    {
        text: "¿Qué te recarga de energía?",
        options: [
            { text: "Tiempo a solas en silencio", auras: { violeta: 3, blanco: 2, azul: 1 } },
            { text: "Estar en la naturaleza", auras: { verde: 3, turquesa: 2, azul: 1 } },
            { text: "Estar con personas que amo", auras: { rosa: 3, amarillo: 2, naranja: 1 } },
            { text: "Hacer algo activo o creativo", auras: { naranja: 3, rojo: 2, amarillo: 1 } }
        ]
    },
    {
        text: "¿Cuál es tu mayor fortaleza?",
        options: [
            { text: "Mi capacidad de amar y entender", auras: { rosa: 3, verde: 2, blanco: 1 } },
            { text: "Mi determinación imparable", auras: { rojo: 3, negro: 2, naranja: 1 } },
            { text: "Mi creatividad e ideas", auras: { amarillo: 3, turquesa: 2, violeta: 1 } },
            { text: "Mi calma en el caos", auras: { azul: 3, verde: 2, dorado: 1 } }
        ]
    },
    {
        text: "¿Qué color te atrae más sin pensarlo?",
        options: [
            { text: "Morado o azul oscuro", auras: { violeta: 3, azul: 2, negro: 1 } },
            { text: "Verde o turquesa", auras: { verde: 3, turquesa: 2, azul: 1 } },
            { text: "Dorado o amarillo", auras: { dorado: 3, amarillo: 2, naranja: 1 } },
            { text: "Rojo o rosa", auras: { rojo: 2, rosa: 2, naranja: 2 } }
        ]
    },
    {
        text: "¿Qué dicen los demás de ti?",
        options: [
            { text: "Que transmito paz y confianza", auras: { azul: 3, verde: 2, blanco: 1 } },
            { text: "Que tengo una energía especial", auras: { dorado: 3, violeta: 2, turquesa: 1 } },
            { text: "Que soy intenso/a y apasionado/a", auras: { rojo: 3, naranja: 2, rosa: 1 } },
            { text: "Que soy misterioso/a e interesante", auras: { negro: 3, violeta: 2, turquesa: 1 } }
        ]
    },
    {
        text: "¿Cómo manejas los momentos difíciles?",
        options: [
            { text: "Busco el aprendizaje oculto", auras: { violeta: 3, dorado: 2, blanco: 1 } },
            { text: "Me fortalezco y sigo adelante", auras: { negro: 3, rojo: 2, naranja: 1 } },
            { text: "Proceso mis emociones profundamente", auras: { azul: 3, rosa: 2, verde: 1 } },
            { text: "Busco el lado positivo siempre", auras: { amarillo: 3, rosa: 2, naranja: 1 } }
        ]
    },
    {
        text: "Si pudieras tener un don, sería...",
        options: [
            { text: "Sanar a otros con mi presencia", auras: { verde: 3, rosa: 2, blanco: 1 } },
            { text: "Ver el futuro o leer energías", auras: { violeta: 3, dorado: 2, turquesa: 1 } },
            { text: "Inspirar y motivar masivamente", auras: { amarillo: 3, naranja: 2, rojo: 1 } },
            { text: "Proteger a quienes amo de todo mal", auras: { negro: 3, rojo: 2, azul: 1 } }
        ]
    }
];
