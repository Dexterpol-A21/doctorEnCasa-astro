export interface ServiceData {
    title: string;
    slug: string;
    shortDescription: string;
    description: string;
    icon: string;
    features: string[];
    price?: string;
    benefits: string[];
    colorClass: string;
    spotlightColor: string;
}

export const services: ServiceData[] = [
    {
        title: "Consulta General",
        slug: "consulta-general",
        icon: "IconStethoscope",
        shortDescription: "Evaluación médica completa en la comodidad de tu hogar con diagnóstico preciso y plan de tratamiento personalizado.",
        description: "Llevamos el consultorio médico hasta tu sala o habitación. Atención por médico general diseñada para diagnosticar y tratar padecimientos agudos y comunes sin que tengas que enfrentarte al tráfico o salas de espera.",
        features: [
            "Valoración física completa",
            "Toma de signos vitales",
            "Historia clínica detallada",
            "Diagnóstico y prescripción inmediata"
        ],
        benefits: [
            "Ideal para pacientes débiles, encamados, adultos mayores y con capacidades diferentes",
            "Niños y adultos que no desean exponer a traslados",
            "Evita contagios en salas de espera"
        ],
        colorClass: "bg-blue-50",
        spotlightColor: "rgba(59, 130, 246, 0.15)"
    },
    {
        title: "Enfermedades Crónicas",
        slug: "control-enfermedades-cronicas",
        icon: "IconHeartRateMonitor",
        shortDescription: "Monitoreo y control periódico de diabetes e hipertensión sin salir de casa.",
        description: "El control adecuado de enfermedades como la diabetes y la hipertensión es vital para una vida plena. Ofrecemos seguimiento médico periódico en tu domicilio para ajustar tratamientos, monitorear niveles y prevenir complicaciones a largo plazo.",
        features: [
            "Monitoreo de glucosa y presión arterial",
            "Ajuste de medicamentos",
            "Revisión de pies y circulación",
            "Educación nutricional básica"
        ],
        benefits: [
            "Prevención de complicaciones graves",
            "Registro histórico de tu salud",
            "Trato familiar y continuo"
        ],
        colorClass: "bg-rose-50",
        spotlightColor: "rgba(244, 63, 94, 0.15)"
    },
    {
        title: "Inyecciones",
        slug: "inyecciones-a-domicilio",
        icon: "IconNeedle",
        shortDescription: "Aplicación de medicamentos con material estéril.",
        description: "Contamos con personal médico capacitado para la aplicación de inyecciones intramusculares, intravenosas o colocación de sueros vitaminados y de hidratación. Todo con material 100% estéril y técnica aséptica rigurosa.",
        features: [
            "Inyecciones intramusculares e intravenosas",
            "Aplicación de antibióticos (con receta)",
            "Sueros de hidratación y vitaminados",
            "Manejo de técnica sin dolor"
        ],
        benefits: [
            "Ahorro de tiempo",
            "Material nuevo y sellado",
            "Personal certificado"
        ],
        colorClass: "bg-sky-50",
        spotlightColor: "rgba(14, 165, 233, 0.15)"
    },
    {
        title: "Recetas Médicas",
        slug: "recetas-medicas",
        icon: "IconPrescription",
        shortDescription: "Valoración médica profesional para la prescripción, renovación y ajuste detallado de tus medicamentos y tratamientos.",
        description: "Si necesitas renovar tu tratamiento habitual o requieres una validación médica para adquirir antibióticos y controlados, realizamos la valoración necesaria para expedir tu receta médica de forma legal y segura.",
        features: [
            "Valoración para renovación de recetas",
            "Recetas digitales y físicas válidas",
            "Ajuste de dosis si es necesario",
            "Orientación sobre genéricos vs patente"
        ],
        benefits: [
            "Cumplimiento legal y sanitario",
            "Seguridad en tu tratamiento",
            "Respaldo de cédula profesional"
        ],
        colorClass: "bg-emerald-50",
        spotlightColor: "rgba(16, 185, 129, 0.15)"
    },
    {
        title: "Post-operatorio",
        slug: "cuidados-post-operatorios",
        icon: "IconBandage",
        shortDescription: "Curaciones de heridas quirúrgicas y retiro seguro de puntos o grapas.",
        description: "La recuperación después de una cirugía es crítica. Te ayudamos con el cuidado de tus heridas quirúrgicas, curaciones avanzadas y el retiro seguro de puntos o grapas para asegurar una cicatrización óptima y libre de infecciones.",
        features: [
            "Limpieza y curación de heridas",
            "Retiro de puntos y grapas",
            "Vigilancia de signos de infección",
            "Manejo del dolor post-quirúrgico"
        ],
        benefits: [
            "Recuperación más rápida",
            "Menor riesgo de infección",
            "Sin traslados dolorosos"
        ],
        colorClass: "bg-violet-50",
        spotlightColor: "rgba(139, 92, 246, 0.15)"
    },
    {
        title: "Certificados",
        slug: "certificados-medicos",
        icon: "IconCertificate",
        shortDescription: "Emisión de certificados médicos oficiales con validez garantizada para cualquier trámite escolar, deportivo o laboral.",
        description: "Emitimos certificados médicos oficiales tras una valoración física rigurosa. Documentos válidos para inscripciones escolares, trámites laborales, gimnasios o actividades deportivas.",
        features: [
            "Certificados escolares y laborales",
            "Valoración de aptitud física",
            "Documentos con cédula profesional",
            "Historial clínico breve"
        ],
        benefits: [
            "Validez oficial garantizada",
            "Entrega inmediata",
            "Evaluación real y honesta"
        ],
        colorClass: "bg-amber-50",
        spotlightColor: "rgba(245, 158, 11, 0.15)"
    }
];