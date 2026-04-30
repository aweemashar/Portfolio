import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { 
  Mail, Phone, Linkedin, ExternalLink, 
  Code2, Database, Cloud, ShieldCheck, 
  Download, ChevronRight, Server, Boxes, 
  Activity, MapPin, GraduationCap, Award, Github
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

// @ts-ignore
import profileImg from "@assets/aweem_headshot_transparent.png";
// @ts-ignore
import resumePdf from "@assets/Aweem_Ashar_Bhatti_BE_Resume_1777541956485.pdf";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

export default function Home() {
  const [activeSection, setActiveSection] = useState("hero");
  const { toast } = useToast();

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll("section");
      let current = "hero";
      sections.forEach((section) => {
        const sectionTop = section.offsetTop;
        if (window.scrollY >= sectionTop - 200) {
          current = section.getAttribute("id") || "hero";
        }
      });
      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleContactSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = formData.get("name");
    const email = formData.get("email");
    const message = formData.get("message");
    
    window.location.href = `mailto:aweeemashar@gmail.com?subject=Contact from Portfolio: ${name}&body=${message}%0A%0AFrom: ${name} (${email})`;
    
    toast({
      title: "Opening mail client...",
      description: "Redirecting you to your email client to send the message.",
    });
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      {/* Navigation */}
      <header className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border/40">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="text-xl font-mono font-bold tracking-tighter text-primary">
            AAB<span className="text-foreground">.</span>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            {["About", "Skills", "Experience", "Projects", "Services"].map((item) => (
              <button 
                key={item}
                onClick={() => scrollTo(item.toLowerCase())}
                className={`transition-colors hover:text-primary ${activeSection === item.toLowerCase() ? "text-primary" : "text-muted-foreground"}`}
              >
                {item}
              </button>
            ))}
          </nav>
          <div className="flex items-center gap-4">
            <a href={resumePdf} download="Aweem_Ashar_Bhatti_Resume.pdf" target="_blank" rel="noreferrer">
              <Button variant="ghost" size="sm" className="hidden sm:flex gap-2">
                <Download className="w-4 h-4" /> CV
              </Button>
            </a>
            <Button onClick={() => scrollTo("contact")} size="sm" className="gap-2">
              Hire Me <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </header>

      <main className="pt-16">
        {/* Hero Section */}
        <section id="hero" className="min-h-[90vh] flex items-center relative overflow-hidden">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
          
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-20">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div 
                initial="hidden"
                animate="visible"
                variants={staggerContainer}
                className="max-w-2xl"
              >
                <motion.div variants={fadeIn} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-mono mb-6 border border-primary/20">
                  <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
                  Available for new opportunities
                </motion.div>
                
                <motion.div variants={fadeIn}>
                  <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-4 text-foreground">
                    Aweem Ashar <br />
                    <span className="text-primary">Bhatti</span>
                  </h1>
                </motion.div>

                <motion.div variants={fadeIn}>
                  <p className="text-xl sm:text-2xl text-muted-foreground mb-6 font-medium">
                    Senior Backend Engineer & Data Science Professional
                  </p>
                </motion.div>
                
                <motion.div variants={fadeIn} className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-8">
                  <div className="flex items-center gap-2"><MapPin className="w-4 h-4" /> Lahore, Pakistan</div>
                  <div className="flex items-center gap-2"><Mail className="w-4 h-4" /> aweeemashar@gmail.com</div>
                  <div className="flex items-center gap-2"><Phone className="w-4 h-4" /> +92 327 1000340</div>
                </motion.div>

                <motion.p variants={fadeIn} className="text-base leading-relaxed text-muted-foreground mb-8 max-w-xl">
                  Backend Engineer with 6+ years of experience designing, developing, and scaling cloud-native backend systems using Python 3.11, FastAPI, Django, PostgreSQL, Redis, and GCP. Proven track record building high-performance RESTful APIs, event-driven data pipelines, and microservices architecture.
                </motion.p>

                <motion.div variants={fadeIn} className="flex flex-wrap gap-4">
                  <Button onClick={() => scrollTo("projects")} size="lg" className="h-12 px-8">
                    View Projects
                  </Button>
                  <Button onClick={() => window.open('https://www.linkedin.com/in/aweemashar/', '_blank')} variant="outline" size="lg" className="h-12 px-8 gap-2">
                    <Linkedin className="w-4 h-4" /> LinkedIn
                  </Button>
                </motion.div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="relative mx-auto lg:ml-auto max-w-md w-full aspect-[4/5]"
              >
                <div className="absolute inset-0 bg-primary/25 rounded-full blur-3xl transform scale-90"></div>
                <img
                  src={profileImg}
                  alt="Aweem Ashar Bhatti"
                  className="relative w-full h-full object-contain object-bottom contrast-110 brightness-95 drop-shadow-2xl"
                  style={{
                    WebkitMaskImage:
                      "radial-gradient(ellipse 75% 85% at 50% 55%, rgba(0,0,0,1) 55%, rgba(0,0,0,0.85) 70%, rgba(0,0,0,0.4) 85%, rgba(0,0,0,0) 100%)",
                    maskImage:
                      "radial-gradient(ellipse 75% 85% at 50% 55%, rgba(0,0,0,1) 55%, rgba(0,0,0,0.85) 70%, rgba(0,0,0,0.4) 85%, rgba(0,0,0,0) 100%)",
                  }}
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="py-24 bg-muted/30">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeIn}
              className="mb-16"
            >
              <h2 className="text-3xl font-bold mb-4">Core Services</h2>
              <div className="w-20 h-1 bg-primary rounded-full mb-6"></div>
              <p className="text-muted-foreground max-w-2xl">Specialized engineering solutions for high-performance applications and scalable infrastructure.</p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  icon: <Code2 className="w-8 h-8 text-primary" />,
                  title: "Backend API Development",
                  desc: "High-performance RESTful APIs using Python, FastAPI, and Django with a focus on TDD and DDD."
                },
                {
                  icon: <Cloud className="w-8 h-8 text-primary" />,
                  title: "Cloud-Native Microservices",
                  desc: "Designing and orchestrating containerized microservices using Docker, Kubernetes, and GCP."
                },
                {
                  icon: <Activity className="w-8 h-8 text-primary" />,
                  title: "Data Pipelines & ETL",
                  desc: "Building event-driven data pipelines using Apache Airflow, Celery, Redis, and PostgreSQL."
                },
                {
                  icon: <ShieldCheck className="w-8 h-8 text-primary" />,
                  title: "Fintech Compliance Engineering",
                  desc: "Secure financial backend solutions compliant with PCI DSS and strict banking regulations."
                }
              ].map((service, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                >
                  <Card className="h-full bg-card hover:bg-muted/50 transition-colors border-border/50 hover:border-primary/50 group">
                    <CardContent className="p-6 flex flex-col h-full">
                      <div className="mb-6 p-3 bg-primary/10 rounded-xl w-fit group-hover:scale-110 transition-transform">
                        {service.icon}
                      </div>
                      <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                      <p className="text-muted-foreground text-sm flex-grow leading-relaxed">
                        {service.desc}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Experience Section */}
        <section id="experience" className="py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeIn}
              className="mb-16"
            >
              <h2 className="text-3xl font-bold mb-4">Work Experience</h2>
              <div className="w-20 h-1 bg-primary rounded-full"></div>
            </motion.div>

            <div className="max-w-4xl relative">
              <div className="absolute left-[15px] sm:left-[23px] top-4 bottom-4 w-px bg-border"></div>
              
              {[
                {
                  title: "Senior Software Engineer",
                  company: "ALGO AI",
                  date: "Aug 2024 – Present",
                  location: "Lahore, Pakistan",
                  points: [
                    "Lead the architecture and end-to-end delivery of cloud-native fintech backend platforms in Python 3.11, FastAPI, and Django — owning system design, API contracts, and technical roadmap across multiple squads.",
                    "Define service boundaries and event-driven patterns for a distributed microservices ecosystem on GCP (Cloud Run, GKE, Cloud Storage), driving decisions on data modeling, scalability, and resilience for high-volume financial workloads.",
                    "Partner with product, security, and compliance leadership to translate regulatory requirements (PCI DSS, State Bank of Pakistan) into engineering standards, threat models, and secure-by-default service blueprints.",
                    "Establish engineering excellence practices — TDD, DDD, code review standards, and architectural decision records — and mentor a team of mid and junior engineers through 1:1s, design reviews, and pairing.",
                    "Own the platform's CI/CD, observability, and reliability strategy: TeamCity pipelines, automated test gates with pytest, Prometheus/Grafana SLOs, and incident response playbooks that sustain 99.99% production uptime.",
                    "Drive performance and cost optimization across PostgreSQL, Redis, and Kubernetes workloads, delivering measurable reductions in latency and infrastructure spend while scaling to growing transaction volume."
                  ]
                },
                {
                  title: "Backend Engineer",
                  company: "Harri",
                  date: "Jan 2022 – Jul 2024",
                  location: "Remote",
                  points: [
                    "Developed and maintained scalable backend services for an AI-driven hospitality platform using Python, FastAPI, PostgreSQL, and Redis.",
                    "Optimized PostgreSQL and MongoDB performance, improving API response times and system efficiency by 30%.",
                    "Collaborated with cross-functional teams to design and deploy microservices architecture for high availability using Docker and Kubernetes.",
                    "Built end-to-end CI/CD pipelines with TeamCity and Azure DevOps, automated unit/integration testing, and implemented observability tools to reduce production incident resolution time by 40%."
                  ]
                },
                {
                  title: "Software Engineer",
                  company: "Tasdeeq",
                  date: "Jan 2021 – Dec 2021",
                  location: "Lahore, Pakistan",
                  points: [
                    "Developed and maintained fintech applications enabling credit information reporting (CIR) under State Bank of Pakistan regulations.",
                    "Collaborated with cross-functional teams to design scalable solutions for secure financial data exchange.",
                    "Implemented integration with financial institutions ensuring compliance and data accuracy.",
                    "Optimized backend systems for performance and reliability on cloud-based architecture, reducing response time by 20% and improving scalability for 100K+ monthly users."
                  ]
                },
                {
                  title: "Associate Software Engineer",
                  company: "Emblem Technologies",
                  date: "Feb 2020 – Dec 2020",
                  location: "Lahore, Pakistan",
                  points: [
                    "Developed and maintained core services and product features using modern software development practices.",
                    "Collaborated with cross-functional teams to design scalable solutions improving system reliability by 15%.",
                    "Assisted in debugging and optimizing application performance for improved user experience.",
                    "Participated in agile sprints, contributing to continuous integration and deployment pipelines."
                  ]
                }
              ].map((job, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5 }}
                  className="relative pl-12 sm:pl-16 pb-12 last:pb-0"
                >
                  <div className="absolute left-0 sm:left-2 top-2 w-8 h-8 rounded-full bg-card border-2 border-primary flex items-center justify-center shadow-sm">
                    <div className="w-2 h-2 rounded-full bg-primary"></div>
                  </div>
                  
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 gap-2">
                    <div>
                      <h3 className="text-xl font-bold text-foreground">{job.title}</h3>
                      <div className="text-lg text-primary font-medium">{job.company}</div>
                    </div>
                    <div className="text-sm font-mono text-muted-foreground flex flex-col sm:items-end">
                      <span>{job.date}</span>
                      <span>{job.location}</span>
                    </div>
                  </div>
                  
                  <ul className="space-y-3">
                    {job.points.map((point, j) => (
                      <li key={j} className="text-muted-foreground text-sm leading-relaxed flex items-start">
                        <span className="text-primary mr-2 mt-1.5 opacity-50">▹</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="py-24 bg-muted/30">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeIn}
              className="mb-16"
            >
              <h2 className="text-3xl font-bold mb-4">Technical Arsenal</h2>
              <div className="w-20 h-1 bg-primary rounded-full"></div>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  title: "Programming & Frameworks",
                  icon: <Code2 className="w-5 h-5 text-primary" />,
                  skills: ["Python 3.11", "FastAPI", "Django", "Django REST Framework", "Node.js", "Pydantic"]
                },
                {
                  title: "Cloud & DevOps",
                  icon: <Cloud className="w-5 h-5 text-primary" />,
                  skills: ["GCP (Cloud Run, GKE)", "Docker", "Kubernetes", "Ansible", "Prometheus", "Grafana", "TeamCity"]
                },
                {
                  title: "Databases & Caching",
                  icon: <Database className="w-5 h-5 text-primary" />,
                  skills: ["PostgreSQL", "MongoDB", "Redis", "SQLAlchemy"]
                },
                {
                  title: "Testing & CI/CD",
                  icon: <ShieldCheck className="w-5 h-5 text-primary" />,
                  skills: ["TDD", "DDD", "pytest", "CI/CD Pipelines"]
                },
                {
                  title: "Distributed Systems",
                  icon: <Server className="w-5 h-5 text-primary" />,
                  skills: ["Microservices", "Event-Driven Design", "Apache Airflow", "Celery", "Concurrent Programming"]
                },
                {
                  title: "Fintech & Compliance",
                  icon: <Boxes className="w-5 h-5 text-primary" />,
                  skills: ["Financial Data Security", "PCI DSS", "State Bank of Pakistan Regulations"]
                }
              ].map((category, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Card className="h-full bg-card border-border/50">
                    <CardContent className="p-6">
                      <div className="flex items-center gap-3 mb-6">
                        <div className="p-2 bg-primary/10 rounded-lg">{category.icon}</div>
                        <h3 className="font-bold text-lg">{category.title}</h3>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {category.skills.map((skill, j) => (
                          <Badge key={j} variant="secondary" className="bg-muted hover:bg-muted text-muted-foreground font-normal border border-border/50 py-1">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeIn}
              className="mb-16"
            >
              <h2 className="text-3xl font-bold mb-4">Featured Projects</h2>
              <div className="w-20 h-1 bg-primary rounded-full"></div>
            </motion.div>

            <div className="grid lg:grid-cols-2 gap-12">
              {[
                {
                  name: "MaxPilot",
                  desc: "A comprehensive workforce management platform. Engineered robust backend systems and scheduling algorithms to manage complex employee data and workflows efficiently.",
                  img: "/projects/maxpilot.png",
                  url: "https://maxpilot.com",
                  tags: ["Python", "FastAPI", "PostgreSQL", "Redis", "Docker"]
                },
                {
                  name: "Best Buy Mall (Business Portal)",
                  desc: "B2B e-commerce platform business portal. Developed scalable microservices to handle inventory management, vendor operations, and high-volume transaction processing.",
                  img: "/projects/bestbuymall.png",
                  url: "https://business.bestbuymall.pk",
                  tags: ["Django", "PostgreSQL", "GCP", "Kubernetes", "Celery"]
                }
              ].map((project, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="group"
                >
                  <Card className="overflow-hidden border-border/50 bg-card hover:border-primary/30 transition-all duration-300 shadow-sm hover:shadow-xl hover:shadow-primary/5">
                    <div className="aspect-[16/9] overflow-hidden relative border-b border-border/50">
                      <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity z-10 mix-blend-overlay"></div>
                      <img 
                        src={import.meta.env.BASE_URL.replace(/\/$/, "") + project.img} 
                        alt={project.name} 
                        className="w-full h-full object-cover object-top transform group-hover:scale-105 transition-transform duration-700"
                        onError={(e) => {
                          // Fallback if image path issues
                          e.currentTarget.src = `https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80`;
                        }}
                      />
                    </div>
                    <CardContent className="p-8">
                      <div className="flex justify-between items-start mb-4">
                        <h3 className="text-2xl font-bold">{project.name}</h3>
                        <Button variant="ghost" size="sm" className="gap-2" onClick={() => window.open(project.url, '_blank')}>
                          Visit <ExternalLink className="w-4 h-4" />
                        </Button>
                      </div>
                      <p className="text-muted-foreground mb-6 leading-relaxed">
                        {project.desc}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {project.tags.map((tag, j) => (
                          <span key={j} className="text-xs font-mono text-primary bg-primary/10 px-2 py-1 rounded">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Education & Certifications */}
        <section id="education" className="py-24 bg-muted/30">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-16">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <div className="flex items-center gap-3 mb-8">
                  <GraduationCap className="w-8 h-8 text-primary" />
                  <h2 className="text-3xl font-bold">Education</h2>
                </div>
                <Card className="bg-card border-border/50">
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold mb-2">Bachelor of Science in Software Engineering</h3>
                    <p className="text-primary font-medium mb-4">COMSATS University Islamabad, Lahore Campus</p>
                    <div className="flex justify-between text-muted-foreground text-sm font-mono">
                      <span>Graduated: Jun 2020</span>
                      <span>GPA: 3.11</span>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <div className="flex items-center gap-3 mb-8">
                  <Award className="w-8 h-8 text-primary" />
                  <h2 className="text-3xl font-bold">Certifications</h2>
                </div>
                <div className="space-y-4">
                  {[
                    { title: "English For Work", issuer: "LUMSx", date: "02/2025" },
                    { title: "Getting Started With DevOps on AWS", issuer: "AWS Training and Certification", date: "09/2022" },
                    { title: "Foundations: Data, Data, Everywhere", issuer: "Coursera | Google Career Certificate", date: "05/2022" },
                    { title: "REST API – Intermediate", issuer: "Hackerrank", date: "01/2023" }
                  ].map((cert, i) => (
                    <Card key={i} className="bg-card border-border/50">
                      <CardContent className="p-4 flex justify-between items-center gap-4">
                        <div>
                          <h4 className="font-bold text-sm sm:text-base">{cert.title}</h4>
                          <p className="text-xs text-muted-foreground mt-1">{cert.issuer}</p>
                        </div>
                        <div className="text-xs font-mono text-primary whitespace-nowrap">{cert.date}</div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-32 relative">
          <div className="absolute inset-0 bg-primary/5 [mask-image:linear-gradient(to_bottom,transparent,black)]"></div>
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-4xl mx-auto">
              <motion.div 
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeIn}
                className="text-center mb-16"
              >
                <h2 className="text-4xl sm:text-5xl font-bold mb-6">Let's build something.</h2>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  Currently open to new opportunities. Whether you have a question, a project proposal, or just want to say hi, I'll try my best to get back to you!
                </p>
              </motion.div>

              <div className="grid md:grid-cols-5 gap-12">
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="md:col-span-2 space-y-8"
                >
                  <div>
                    <h3 className="text-xl font-bold mb-6">Contact Info</h3>
                    <div className="space-y-6">
                      <a href="mailto:aweeemashar@gmail.com" className="flex items-center gap-4 text-muted-foreground hover:text-primary transition-colors group">
                        <div className="p-3 bg-muted rounded-full group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                          <Mail className="w-5 h-5" />
                        </div>
                        <div>
                          <div className="text-sm font-medium text-foreground">Email</div>
                          <div className="text-sm">aweeemashar@gmail.com</div>
                        </div>
                      </a>
                      
                      <a href="tel:+923271000340" className="flex items-center gap-4 text-muted-foreground hover:text-primary transition-colors group">
                        <div className="p-3 bg-muted rounded-full group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                          <Phone className="w-5 h-5" />
                        </div>
                        <div>
                          <div className="text-sm font-medium text-foreground">Phone</div>
                          <div className="text-sm">+92 327 1000340</div>
                        </div>
                      </a>
                      
                      <a href="https://www.linkedin.com/in/aweemashar/" target="_blank" rel="noreferrer" className="flex items-center gap-4 text-muted-foreground hover:text-primary transition-colors group">
                        <div className="p-3 bg-muted rounded-full group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                          <Linkedin className="w-5 h-5" />
                        </div>
                        <div>
                          <div className="text-sm font-medium text-foreground">LinkedIn</div>
                          <div className="text-sm">/in/aweemashar</div>
                        </div>
                      </a>
                    </div>
                  </div>
                </motion.div>

                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, delay: 0.2 }}
                  className="md:col-span-3"
                >
                  <Card className="bg-card border-border/50">
                    <CardContent className="p-6 sm:p-8">
                      <form onSubmit={handleContactSubmit} className="space-y-6">
                        <div className="grid sm:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <label htmlFor="name" className="text-sm font-medium">Name</label>
                            <Input id="name" name="name" placeholder="John Doe" required className="bg-muted/50 border-border/50 focus-visible:ring-primary/50" />
                          </div>
                          <div className="space-y-2">
                            <label htmlFor="email" className="text-sm font-medium">Email</label>
                            <Input id="email" name="email" type="email" placeholder="john@example.com" required className="bg-muted/50 border-border/50 focus-visible:ring-primary/50" />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <label htmlFor="message" className="text-sm font-medium">Message</label>
                          <Textarea id="message" name="message" placeholder="How can I help you?" rows={5} required className="bg-muted/50 border-border/50 focus-visible:ring-primary/50 resize-none" />
                        </div>
                        <Button type="submit" className="w-full h-12 text-base font-medium">
                          Send Message <ChevronRight className="w-4 h-4 ml-2" />
                        </Button>
                      </form>
                    </CardContent>
                  </Card>
                </motion.div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border/40 py-8 bg-muted/20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Aweem Ashar Bhatti. All rights reserved.
          </div>
          <div className="flex items-center gap-4">
            <a href="https://github.com" target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
              <Github className="w-5 h-5" />
            </a>
            <a href="https://www.linkedin.com/in/aweemashar/" target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
              <Linkedin className="w-5 h-5" />
            </a>
            <a href="mailto:aweeemashar@gmail.com" className="text-muted-foreground hover:text-primary transition-colors">
              <Mail className="w-5 h-5" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
