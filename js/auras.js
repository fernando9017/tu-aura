// ✨ Tu Aura - Definiciones de Auras

const AURAS = {
    violeta: {
        name: "Aura Violeta",
        emoji: "🔮",
        color: "#9333EA",
        gradient: "linear-gradient(135deg, #7C3AED, #A855F7, #C084FC)",
        meaning: "Eres un alma vieja con una conexión profunda con lo espiritual. Tu intuición es tu superpoder y rara vez te equivocas cuando sigues tu instinto.",
        traits: ["Intuición poderosa", "Sabiduría natural", "Conexión espiritual", "Mente profunda"],
        advice: "Confía en esos presentimientos que tienes. El universo te habla constantemente, solo necesitas escuchar.",
        compatible: ["Azul", "Blanco"],
        percentage: "Solo el 8% de las personas tienen aura violeta"
    },
    azul: {
        name: "Aura Azul",
        emoji: "💙",
        color: "#3B82F6",
        gradient: "linear-gradient(135deg, #2563EB, #3B82F6, #60A5FA)",
        meaning: "Transmites calma y confianza. La gente se siente segura a tu lado porque tu energía es como un mar tranquilo. Eres el/la amigo/a en quien todos confían.",
        traits: ["Tranquilidad", "Confiable", "Pensador/a profundo/a", "Leal"],
        advice: "Tu paz interior es contagiosa. No subestimes el impacto que tu presencia calmada tiene en otros.",
        compatible: ["Violeta", "Verde"],
        percentage: "El 12% de las personas tienen aura azul"
    },
    verde: {
        name: "Aura Verde",
        emoji: "💚",
        color: "#22C55E",
        gradient: "linear-gradient(135deg, #16A34A, #22C55E, #4ADE80)",
        meaning: "Eres un sanador natural. Tu energía equilibrada y tu conexión con la naturaleza te hacen alguien que restaura la paz donde sea que vayas.",
        traits: ["Sanador/a natural", "Equilibrado/a", "Crecimiento constante", "Armonía"],
        advice: "Tu don es sanar, pero recuerda sanarte a ti primero. No puedes servir de una taza vacía.",
        compatible: ["Azul", "Rosa"],
        percentage: "El 15% de las personas tienen aura verde"
    },
    amarillo: {
        name: "Aura Amarilla",
        emoji: "💛",
        color: "#EAB308",
        gradient: "linear-gradient(135deg, #CA8A04, #EAB308, #FDE047)",
        meaning: "Eres pura luz solar en forma humana. Tu optimismo y creatividad iluminan cualquier habitación. La gente se siente más feliz cerca de ti.",
        traits: ["Optimista", "Creativo/a", "Alegre", "Inspirador/a"],
        advice: "Tu luz es un regalo, pero asegúrate de no apagarla por brillar para otros. Tu felicidad importa.",
        compatible: ["Naranja", "Rosa"],
        percentage: "El 11% de las personas tienen aura amarilla"
    },
    naranja: {
        name: "Aura Naranja",
        emoji: "🧡",
        color: "#F97316",
        gradient: "linear-gradient(135deg, #EA580C, #F97316, #FB923C)",
        meaning: "Tu energía es magnética y aventurera. Vives la vida con pasión y tu entusiasmo es contagioso. Eres de los que hacen que las cosas pasen.",
        traits: ["Aventurero/a", "Apasionado/a", "Social", "Valiente"],
        advice: "Tu fuego interior es poderoso. Canalízalo en lo que amas y serás imparable.",
        compatible: ["Amarillo", "Rojo"],
        percentage: "El 10% de las personas tienen aura naranja"
    },
    rojo: {
        name: "Aura Roja",
        emoji: "❤️",
        color: "#EF4444",
        gradient: "linear-gradient(135deg, #DC2626, #EF4444, #F87171)",
        meaning: "Eres fuerza pura y determinación. Tu energía es intensa y poderosa. Cuando te propones algo, nada ni nadie te detiene.",
        traits: ["Líder natural", "Determinado/a", "Intenso/a", "Poderoso/a"],
        advice: "Tu intensidad es tu mayor fortaleza, pero aprende cuándo soltar. No todo es una batalla.",
        compatible: ["Naranja", "Negro"],
        percentage: "El 9% de las personas tienen aura roja"
    },
    rosa: {
        name: "Aura Rosa",
        emoji: "💗",
        color: "#EC4899",
        gradient: "linear-gradient(135deg, #DB2777, #EC4899, #F472B6)",
        meaning: "Tienes el corazón más grande. Tu capacidad de amar y tu empatía son extraordinarias. Haces sentir especiales a todos los que te rodean.",
        traits: ["Amoroso/a", "Empático/a", "Romántico/a", "Compasivo/a"],
        advice: "Tu amor es infinito, pero recuerda darte a ti mismo/a el mismo amor que das a otros.",
        compatible: ["Verde", "Amarillo"],
        percentage: "El 13% de las personas tienen aura rosa"
    },
    turquesa: {
        name: "Aura Turquesa",
        emoji: "💎",
        color: "#14B8A6",
        gradient: "linear-gradient(135deg, #0D9488, #14B8A6, #2DD4BF)",
        meaning: "Eres un comunicador nato con un alma única. Tu perspectiva del mundo es diferente y eso es tu magia. Inspiras a otros a pensar diferente.",
        traits: ["Comunicador/a", "Único/a", "Carismático/a", "Visionario/a"],
        advice: "Tu voz importa más de lo que crees. El mundo necesita tu perspectiva única.",
        compatible: ["Azul", "Violeta"],
        percentage: "El 7% de las personas tienen aura turquesa"
    },
    dorado: {
        name: "Aura Dorada",
        emoji: "✨",
        color: "#F59E0B",
        gradient: "linear-gradient(135deg, #D97706, #F59E0B, #FBBF24)",
        meaning: "Tienes una energía extraordinaria y elevada. Hay algo especial en ti que la gente percibe. Estás destinado/a a cosas grandes.",
        traits: ["Iluminado/a", "Carismático/a", "Protector/a", "Abundante"],
        advice: "Ya tienes todo lo que necesitas dentro de ti. Confía en tu luz dorada.",
        compatible: ["Blanco", "Violeta"],
        percentage: "Solo el 5% de las personas tienen aura dorada"
    },
    blanco: {
        name: "Aura Blanca",
        emoji: "🤍",
        color: "#F8FAFC",
        gradient: "linear-gradient(135deg, #E2E8F0, #F8FAFC, #FFFFFF)",
        meaning: "Tu pureza de espíritu es rara. Eres un alma nueva o una muy evolucionada. Tu presencia tiene un efecto purificador en otros.",
        traits: ["Puro/a", "Elevado/a", "Protegido/a", "Trascendente"],
        advice: "Protege tu energía. Eres sensible a las vibras de otros, aprende a poner límites.",
        compatible: ["Dorado", "Violeta"],
        percentage: "Solo el 4% de las personas tienen aura blanca"
    },
    negro: {
        name: "Aura Negra (Protectora)",
        emoji: "🖤",
        color: "#1F2937",
        gradient: "linear-gradient(135deg, #111827, #1F2937, #374151)",
        meaning: "No te asustes: el aura negra significa protección y transformación. Estás en un momento de cambio profundo o protegiéndote de energías externas.",
        traits: ["Protegido/a", "En transformación", "Misterioso/a", "Resiliente"],
        advice: "Este es un momento de metamorfosis. Lo que sientes como oscuridad es solo el capullo antes de tu transformación.",
        compatible: ["Rojo", "Violeta"],
        percentage: "El 6% de las personas tienen aura negra protectora"
    }
};

const AURA_KEYS = Object.keys(AURAS);
