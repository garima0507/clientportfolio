// App.js
// Enterprise Portfolio – Aditya Chatterjee (JavaScript)
// Tech: React + React-Bootstrap + CSS Animations + Scroll Trigger + Page Loader

import React, { useEffect, useState, useRef } from "react";
import "./App.css";
import { Container, Row, Col, Navbar, Nav, Button, Card, ProgressBar, Badge, Spinner } from "react-bootstrap";

// =============================
// Utilities: Scroll Animation Hook
// =============================
function useScrollAnimation() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("animate-visible");
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return ref;
}

// =============================
// App
// =============================
function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  if (loading) return <PageLoader />;

  return (
    <>
      <MainNavbar />
      <HeroSection />
      <Services />
      <Experience />
      <Skills />
      <CaseStudies />
      <Testimonials />
      <Contact />
      <Footer />
      <WhatsAppChat />
    </>
  );
}

// =============================
// Components
// =============================

function PageLoader() {
  return (
    <div className="loader-wrapper">
      <Spinner animation="border" variant="info" />
      <p className="mt-3">Loading Portfolio...</p>
    </div>
  );
}

function MainNavbar() {
  return (
    <Navbar expand="lg" fixed="top" style={{ background: "#0F172A" }} variant="dark">
      <Container>
        <Navbar.Brand href="#home" style={{ fontWeight: "bold", color: "#38BDF8" }}>
          Aditya Chatterjee
        </Navbar.Brand>
        <Navbar.Toggle />
        <Navbar.Collapse>
          <Nav className="ms-auto">
            <Nav.Link href="#services">Services</Nav.Link>
            <Nav.Link href="#experience">Experience</Nav.Link>
            <Nav.Link href="#skills">Expertise</Nav.Link>
            <Nav.Link href="#case">Case Studies</Nav.Link>
            <Nav.Link href="#contact">Contact</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

function HeroSection() {
  const [imgError, setImgError] = React.useState(false);
  const initials = "AC"; // Aditya Chatterjee

  return (
    <section
      id="home"
      className="hero-section"
      style={{
        background: "linear-gradient(135deg, #020617, #1E3A8A)",
        color: "white",
        padding: "160px 20px",
        textAlign: "center",
      }}
    >
      <Container>
        {/* Profile Image or Initials */}
        {!imgError ? (
          <img
            src={process.env.PUBLIC_URL + "/profile.jpg"}
            alt="Aditya Chatterjee"
            className="profile-image"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="profile-initials">{initials}</div>
        )}

        <h1 className="slide-up mt-4">Brand & Growth Strategy Consultant</h1>
        <p className="lead slide-up-delay">
          Helping technology-driven businesses achieve market clarity, scalable acquisition, and sustainable revenue growth
        </p>
        <div className="zoom-in">
          <Button variant="info" size="lg" className="me-3">Book Strategy Session</Button>
          <Button variant="outline-light" size="lg">View Services</Button>
        </div>
      </Container>
    </section>
  );
}

function Services() {
  const ref = useScrollAnimation();

  const services = [
    "Marketing, Branding & Go-To-Market Advisory (1:1)",
    "Business Positioning & Value Proposition Design",
    "Go-To-Market Strategy & Launch Planning",
    "Revenue Funnel Architecture & Conversion Optimization",
    "Founder-Led Content & Personal Brand Strategy",
    "Startup & Scale-up Marketing Roadmap Development",
  ];

  return (
    <section id="services" className="p-5 bg-light">
      <Container ref={ref} className="animate-hidden">
        <h2 className="text-center mb-4">Professional Services</h2>
        <Row>
          {services.map((service, i) => (
            <Col md={4} key={i} className="mb-4">
              <Card className="shadow border-0 h-100 hover-scale">
                <Card.Body>
                  <Card.Title style={{ color: "#2563EB" }}>{service}</Card.Title>
                  <Card.Text>
                    Structured consulting engagement focused on measurable business outcomes.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

function Experience() {
  const ref = useScrollAnimation();

  const roles = [
    {
      title: "Fractional Head of Growth",
      org: "B2B SaaS & EdTech",
      desc: "Architected revenue funnels, demand generation systems, and GTM execution frameworks driving predictable pipeline growth.",
    },
    {
      title: "Head of Digital Marketing",
      org: "Fintech Organization",
      desc: "Led performance marketing, lifecycle automation, and growth analytics to scale acquisition efficiency and LTV.",
    },
    {
      title: "Growth & Marketing Strategy Consultant",
      org: "Global Startups",
      desc: "Advised founders on positioning, pricing, acquisition models, and monetization strategy across SaaS and D2C sectors.",
    },
    {
      title: "Associate Director – Marketing Strategy",
      org: "Indian School of Business (ISB)",
      desc: "Directed strategic marketing initiatives and executive program growth campaigns.",
    },
    {
      title: "Marketing Head",
      org: "AEGC Global",
      desc: "Owned international marketing operations for student recruitment and partner university growth.",
    },
  ];

  return (
    <section id="experience" className="p-5 timeline-section">
      <Container ref={ref} className="animate-hidden">
        <h2 className="text-center mb-2">Growth Leadership & Strategic Impact</h2>
        <p className="text-center text-muted mb-5">
          Leadership roles and consulting engagements focused on revenue growth, market positioning, and scalable acquisition systems.
        </p>

        <div className="timeline">
          {roles.map((role, i) => (
            <div key={i} className={`timeline-item ${i % 2 === 0 ? "left" : "right"}`}>
              <div className="timeline-content">
                <h5>{role.title}</h5>
                <small className="text-muted">{role.org}</small>
                <p className="mt-2">{role.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

function Skills()  {
const ref = useScrollAnimation();


const skills = [
{ name: "Brand Strategy & Market Positioning", value: 95 },
{ name: "Go-To-Market Planning & Execution", value: 92 },
{ name: "Revenue Funnel Design & CRO", value: 90 },
{ name: "Content & Thought Leadership Strategy", value: 88 },
{ name: "Growth Marketing & Analytics", value: 93 },
];


return (
<section id="skills" className="p-5" style={{ background: "#F1F5F9" }}>
<Container ref={ref} className="animate-hidden">
<h2 className="text-center mb-4">Core Expertise</h2>
{skills.map((skill, i) => (
<div key={i} className="mb-3">
<strong>{skill.name}</strong>
<ProgressBar now={skill.value} variant="info" />
</div>
))}
</Container>
</section>
);
}

function CaseStudies() {
  const ref = useScrollAnimation();

  const cases = [
    { title: "B2B SaaS Repositioning", result: "42% increase in trial-to-paid conversion within 90 days" },
    { title: "Fintech Go-To-Market Launch", result: "First 1,000 active users acquired in under 60 days" },
    { title: "D2C Funnel Optimization", result: "38% reduction in customer acquisition cost (CAC)" },
  ];

  return (
    <section id="case" className="p-5">
      <Container ref={ref} className="animate-hidden">
        <h2 className="text-center mb-4">Selected Case Studies</h2>
        <Row>
          {cases.map((item, i) => (
            <Col md={4} key={i} className="mb-4">
              <Card className="shadow border-0 hover-scale">
                <Card.Body>
                  <Card.Title>{item.title}</Card.Title>
                  <Badge bg="success">{item.result}</Badge>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

function Testimonials() {
  const ref = useScrollAnimation();

  return (
    <section className="p-5 text-center" style={{ background: "#0F172A", color: "white" }}>
      <Container ref={ref} className="animate-hidden">
        <h2>Client Feedback</h2>
        <p>"The repositioning framework directly improved our revenue metrics." – Founder, SaaS Startup</p>
        <p>"Highly structured, data-driven, and practical GTM guidance." – Product Head, Fintech Company</p>
      </Container>
    </section>
  );
}

function Contact() {
  const ref = useScrollAnimation();

  return (
    <section id="contact" className="p-5">
      <Container ref={ref} className="text-center animate-hidden">
        <h2>Engage for Strategic Advisory</h2>
        <p>Topmate Profile: https://topmate.io/adityachatterjee81</p>
        <p>Email: your@email.com</p>
        <Button variant="success">Schedule a Strategy Call</Button>
      </Container>
    </section>
  );
}

function Footer() {
  return (
    <footer style={{ background: "#020617", color: "#CBD5E1" }} className="text-center p-3">
      <Container>
        <small>© 2026 Aditya Chatterjee — Brand & Growth Strategy Consultant</small>
      </Container>
    </footer>
  );
}

function WhatsAppChat() {
  const phoneNumber = "919999999999"; // replace with real number

  return (
    <a
      href={`https://wa.me/${phoneNumber}?text=Hi%20Aditya,%20I%20would%20like%20to%20discuss%20a%20growth%20strategy%20engagement.`}
      target="_blank"
      rel="noopener noreferrer"
      style={{
        position: "fixed",
        bottom: "20px",
        right: "20px",
        background: "#25D366",
        color: "white",
        padding: "14px 18px",
        borderRadius: "50px",
        textDecoration: "none",
        fontWeight: "bold",
        boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
        zIndex: 9999,
      }}
    >
      💬 Chat on WhatsApp
    </a>
  );
}

export default App;


