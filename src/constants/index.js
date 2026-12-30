import project1 from "../assets/projects/project-1.jpg";
import project2 from "../assets/projects/project-2.jpg";
import sandar from "../assets/projects/sandar.jpg";
import VIVEL from "../assets/projects/VIVEL.jpg";
import SISOGEM from "../assets/projects/SISOGEM.jpg";
import SISOGEM3 from "../assets/projects/SISOGEM3.jpg";
import sandar6 from "../assets/projects/sandar6.jpg";
import sandar3 from "../assets/projects/sandar3.jpg";
import sandar4 from "../assets/projects/sandar4.jpg";
import sandar5 from "../assets/projects/sandar5.jpg";
import notaria641 from "../assets/projects/notaria641.jpg";
import notaria642 from "../assets/projects/notaria642.jpg";
import notaria643 from "../assets/projects/notaria643.jpg";
import harmanLogo from "../assets/experience/harman/harmanLogo.png";
import scorecardExcel from "../assets/experience/harman/scorecardExcel.jpg";
import scorecardPowerBI from "../assets/experience/harman/scorecardPowerBI.jpg";
import OTDStandard from "../assets/experience/harman/OTDStandard.jpg";
import automatizacionSAP from "../assets/experience/harman/automatizacionSAP.jpg";
import controlDeIntervenciones from "../assets/experience/harman/controlDeIntervenciones.jpg";
import bambooLogo from "../assets/experience/bamboo/bambooLogo.png";
import bambooResenias from "../assets/experience/bamboo/resenias.png";
import bambooAutomatizacion from "../assets/experience/bamboo/automatizacion.png";

export const HERO_CONTENTS = {
  en: `Systems engineer specializing in software engineering, with experience in business intelligence and process automation. Motivated to learn and master emerging technologies and computer science areas that drive the best development in the industry.`,

  es: `Ingeniero en sistemas con especialidad en Ingeniería de software, teniendo experiencia en la inteligencia de negocios y automatizacion de procesos, con motivación de aprender y dominar nuevas tecnologías emergentes y áreas de las ciencias de la computación que dirijan al mejor desarrollo de la industria.`,
};

export const ABOUT_TEXT = {
  en: `My name is Roboam Ismael Rangel Ceja. I am 27 years old and hold a degree in Computer Systems Engineering from the Instituto Tecnológico de Morelia.

Throughout my academic and professional experience, I have developed skills in process automation and data visualization to support better business intelligence and data-driven decision-making. I also have experience in software development, particularly in frontend technologies such as React and Next.js.

I am interested in continuing to learn and grow professionally in areas such as data analysis, embedded programming, and application development. I have a good level of English and stand out for my adaptability, teamwork, and ability to tackle complex challenges.`,

  es: `Mi nombre es Roboam Ismael Rangel Ceja. Tengo 27 años y soy titulado como Ingeniero en Sistemas Computacionales en el Instituto Tecnológico de Morelia.
A lo largo de mi formación, he adquirido experiencia en la automatizacion de procesos y representacion de datos para mejor inteligencia de negocios. Tambien cuento con experiencia en el desarrollo de software, especialmente en frontend con tecnologías como React y Next.js.

Me interesa seguir aprendiendo y formandome en áreas como analisis de datos, programacion embebida y desarrollo de aplicaciones. Tengo un buen nivel de inglés y me destaco por mi capacidad de adaptación en equipos y al enfrentar retos complejos.`,
};

export const PROJECTS = [
  {
    title: {
      en: "VIVEL Entrepreneurship Academy",
      es: "VIVEL Academia de emprendimiento",
    },
    image: project1,
    secondImage: VIVEL,
    description: {
      en: "I participated in the development of a comprehensive online course platform with features such as admin panel, payment gateway, and live virtual sessions.",
      es: "Participe en el desarrollo de una plataforma completa de cursos en linea con características como administrador, pasarela de pagos y sesiones virtuales en vivo.",
    },
    technologies: ["CodeIgniter", "PHP", "JavaScript", "Bootstrap 5", "MySQL"],
  },
  {
    title: {
      en: "SISOGEM - Government Organs System of the State of Michoacán",
      es: "SISOGEM - Sistema de Órganos de Gobierno del Estado de Michoacán",
    },
    image: SISOGEM,
    secondImage: SISOGEM3,
    thirdImage: project2,
    description: {
      en: "I participated in the development of a governmental platform with features like digital signatures, real-time document editor, and file management, improving efficiency in the state’s administrative processes.",
      es: "Participé en el desarrollo de una plataforma gubernamental con características como firmas digitales, editor de documentos en tiempo real y gestión de archivos, mejorando la eficiencia en los procesos administrativos del estado.",
    },
    technologies: [
      "REACT",
      "Node.JS",
      "AWS",
      "Express.JS",
      "MongoDB",
      "Ant Design",
    ],
  },
  {
    title: {
      en: "Sandar Inmuebles - Real Estate Platform",
      es: "Sandar Inmuebles - Página Inmobiliaria",
    },
    image: sandar,
    secondImage: sandar4,
    thirdImage: sandar5,
    fourthImage: sandar6,
    fifthImage: sandar3, 
    description: {
      en: "I developed a real estate platform with property management services, analytics generation, messaging box, and comprehensive property management, facilitating interaction between users and agents.",
      es: "Desarrollé una plataforma inmobiliaria con servicios de administración de propiedades, generación de analíticas, buzón de mensajería y gestión integral de inmuebles, facilitando la interacción entre usuarios y agentes.",
    },
    technologies: ["REACT", "Tailwind CSS", "FireBase", "Ant Design"],
  },
  {
    title: {
      en: "Notaria 64 - Administrative System",
      es: "Notaria 64 - Sistema Administrativo",
    },
    image: notaria641,
    secondImage: notaria642,
    thirdImage: notaria643,
    description: {
      en: "I was involved in the development of an administrative system for a notarial firm where processes such as wills, procedures, comparisons and powers of attorney are managed. Where you can record progress, notify, check statistical data, etc.",
      es: "Estuve involucrado en el desarrollo de un sistema administrativo para una firma notarial en donde se manejan procesos tales como testamentos, tramites, cotejos y poderes notariales. En donde se puede registrar avances, notificar, checar datos estadisticos, etc.",
    },
    technologies: ["Next.js", "FireBase", "Shadcn", "Lucide"],
  },
];

export const CONTACT = {
  address: {
    en: "Querétaro, Querétaro (open to relocation to Morelia, Michoacán)",
    es: "Querétaro, Querétaro (disponibilidad para reubicación a Morelia, Michoacán)"
  },
  phoneNo: "443-238-1825 (WhatsApp)",
  email: "roboamismael@gmail.com",
};

export const EXPERIENCES = [
  {
    company: "Harman Querétaro",
    role: {
      en: "Professional Intern",
      es: "Residente Profesional",
    },
    period: "2025",
    description: {
      en: "I worked as a process automation intern in the MBU area, designing, developing and improving internal processes to save time and provide better business intelligence for interpreting key data. I collaborated with internal and external teams, both on joint initiatives and by delivering solutions for their individual projects.",
      es: "Trabajé como automatizador de procesos para el área de MBU, diseñando, desarrollando y mejorando procesos internos para ahorrar tiempo y proporcionar mayor inteligencia de negocios en la interpretación de datos relevantes. Colaboré con equipos internos y externos, tanto en iniciativas conjuntas como entregando soluciones para sus propios proyectos.",
    },
    technologies: ["Excel", "Visual Basic for Applications", "PowerBI", "SAP ERP"],
    images: [harmanLogo, scorecardExcel, scorecardPowerBI, automatizacionSAP, controlDeIntervenciones, OTDStandard],
  },
  {
    company: "Bamboo rentas vacacionales y ejecutivas",
    role: {
      en: "Automation and business intelligence specialist",
      es: "Especialista en automatizacion e inteligencia de negocios",
    },
    period: "2026-actual",
    description: {
      en: "Served as IT lead for the company. Continuous implementation of automations for team processes, especially finance, using Sheets, Apps Scripts and JavaScript.",
      es: "Líder de TI de la empresa. Implementé automatizaciones continuas para los procesos de los equipos, especialmente finanzas, usando Sheets, Apps Scripts y JavaScript."
    },
    technologies: ["Google Sheets", "Google Apps Scripts", "JavaScript", "Guesty"],
    images: [bambooLogo, bambooAutomatizacion, bambooResenias],
  },
];
