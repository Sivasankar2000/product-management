
function About() {
    return (
        <div className="about-page">

            {/* Company Branding */}
            <section className="about-header">
                <div className="brand-icon">SN</div>
                <h1>SivaNex Labs</h1>
                <p>Innovating Beyond Technology</p>
            </section>

            {/* Application Information */}
            <section className="about-card">
                <h2>Product Management System</h2>
                <p>
                    A modern web application designed to manage product
                    information, pricing, and product records efficiently.
                </p>

                <div className="about-details">
                    <span>Version</span>
                    <strong>1.0.0</strong>

                    <span>Environment</span>
                    <strong>Production</strong>

                    <span>Developed by</span>
                    <strong>Sivasankar Madhavan</strong>
                </div>
            </section>

            {/* Technology Stack */}
            <section className="about-card">
                <h2>Technology Stack</h2>
                <div className="about-grid">
                    <div className="about-item">
                        <strong>Frontend</strong>
                        <p>React · Vite</p>
                    </div>

                    <div className="about-item">
                        <strong>Backend</strong>
                        <p>Java 21 · Spring Boot</p>
                    </div>

                    <div className="about-item">
                        <strong>Database</strong>
                        <p>PostgreSQL</p>
                    </div>

                    <div className="about-item">
                        <strong>Containerization</strong>
                        <p>Docker</p>
                    </div>
                </div>
            </section>

            {/* Cloud Infrastructure */}
            <section className="about-card">
                <h2>Cloud Infrastructure</h2>

                <div className="infrastructure-item">
                    <strong>Vercel</strong>
                    <p>Frontend Hosting & Deployment</p>
                </div>

                <div className="infrastructure-item">
                    <strong>Render</strong>
                    <p>Backend Application Hosting</p>
                </div>

                <div className="infrastructure-item">
                    <strong>Aiven</strong>
                    <p>Managed PostgreSQL Database</p>
                </div>
            </section>

            {/* Footer */}
            <footer className="about-footer">
                © 2026 SivaNex Labs. All rights reserved.
            </footer>

        </div>
    );
}

export default About;
