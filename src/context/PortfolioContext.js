import { createContext } from "react";

export const PortfolioContext = createContext();

export const PortfolioProvider = ({ children }) => {
  
const developer = {
        name: "Ujjawal Kumar Dixit",
        fullName: "Ujjawal Kumar Dixit",
        role: "Sr. Software Developer",
        clients:1,
        experience: 8,
        phone: '+91-9625473030',
        email: 'ujjawaldixit30@gmail.com',
        linkedin: 'https://www.linkedin.com/in/ujjawal-dixit-789686133/',
        github: 'https://github.com/UjjawalDixit30',
        aboutme: "I am a Full Stack Developer with 8 years of experience in building and delivering high-quality software solutions. I have worked on Service base, telecom and e-commerce projects, creating websites (Admin and CUstomer Panel Both) that are reliable, secure, and user-friendly."
        +"My skills include.NET Core, MVC,API integrations, and microservices architecture.I also have hands - on experience with payment gateway integration,"
        +"ensuring smooth and secure online transactions.I focus on optimizing system performance,improving development workflows,"
        +"and delivering applications that provide a great experience for users.I am passionate about creating solutions that meet business needs and make technology simple and effective. ", 
        
        frontend: ["ASP.NET WebForms(ASPX)", " JavaScript ","  Jquery " ,"HTML ", " CSS "],
        backend: ["ASP.NET Core ", "MVC ", "Python(FastAPI, Flask) "],
         database: [" SQL Server ", "My SQL "], 
         devops: [ "Windows IIS ", " Linux(Ubuntu) with Nginx ", "CI / CD Pipelines(GitHub Actions, Jenkins)", " GitHub ", "JIRA " ],
     
      qualifications: [ 
      { 
        degree: "Diploma In Information Technology ", 
        institution: " Govt.Polytechnic Locknow ",
          startYear: "2013 ", 
        endYear: "2016", 
      }
      ], 
      experienceDetails: [ 
        { role: "Sr.Software Developer ",
          company: "Virtuzo Infosystem Pvt Ltd ", 
            startDate: "Sep 2019",
        endDate: "Present",
           description:" Full Stack Development: Designing and developing web applications using.NET, C #,  and related frameworks.", 
        }, 
        { role: "Software Developer ",
           company: "Incredible india Techxpert Pvt.Ltd. ", 
            startDate: "Sep 2017",
        endDate: "Aug 2019",
           description: "Developed full - stack applications in MVC, API development in MVC,frontend using HTML, BOOTSTRAP and Database SQL Server. ",
           }, 
        ], 
      projects: [ 
        { title: "GS Wireless(Telecom Project)", 
          description: "Developed a portal for real - time SIM activation and recharge with multiple integrations of US - based network APIs such as Lyca,  T - Mobile, Boom, Emida, and Epay and also payment Gateway integrations such as PaPal.",
          tech: ["ASP.NET WebForms ", "ASP.NET Core API ", "SQL Server ", "Windows IIS "], 
          category: "Telecom Development",
          image: "./assets/img/project/central.png",
          url: "https: //pos.gswmax.com/",
        }, 
        
      ],
      timelineData : [
        {
          year: "2016",
          description: "Diploma In Information Technology ",
        },
        {
          year: "2017",
          description: "Joined Incredible india Techxpert Pvt.Ltd as Software Developer",
        },
        {
          year: "2019",
          description: "Joined Virtuzo Infosystem as Sr.Software Developer",
        },
      ],
        // services / expertise
      services: [
        {
          title: "Full-Stack Web Development",
          icon: "bi bi-stack",
          description: "Building scalable, high-performance web applications with React.js, ASP.NET Core, and SQL Server.",
          link: "#"
        },
        {
          title: "API Development & Integration",
          icon: "bi bi-shield-check",
          description: "Designing secure REST APIs in .NET Core and integrating with third-party telecom APIs such as Emida, SurgePay, and T-Mobile.",
          link: "#"
        },
        {
          title: "Cloud & DevOps Solutions",
          icon: "bi bi-cloud-arrow-up",
          description: "Managing deployments, CI/CD pipelines, and server administration on IIS and Ubuntu (Nginx) with Jenkins, GitHub Actions, and Docker.",
          link: "#"
        },
        {
          title: "AI Chatbot Integration",
          icon: "bi bi-cpu",
          description: "Implementing AI-driven chatbot solutions using the ChatGPT API integrated with React.js frontends.",
          link: "#"
        },
        {
          title: "Process Automation",
          icon: "bi bi-gear",
          description: "Automating workflows with microservices, event-driven systems, and optimized backend logic.",
          link: "#"
        },
        {
          title: "Database Design & Optimization",
          icon: "bi bi-graph-up",
          description: "Designing and optimizing relational and NoSQL databases with indexing, query optimization, and scalability in mind.",
          link: "#"
        }
      ],
      }
 
    return (
    <PortfolioContext.Provider value={{ developer }}>
      {children}
    </PortfolioContext.Provider>
  );
};
