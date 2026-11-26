
import React from 'react';
import { Link } from 'react-router-dom';
import ResumeDownload from './ResumeDownload';

const About: React.FC = () => {
    return (
        <div className="site-page-content">
            <h1 style={{ marginLeft: -16 }}>Welcome</h1>
            <h3>I'm Moreshwar Gaidhane</h3>
            <br />

            <div className="text-block">
                <p>
                    I am an Information Technology undergraduate at Bharati
                    Vidyapeeth College of Engineering, Pune, with a strong
                    interest in software engineering and full-stack development.
                    {' '}
                    <b
                        style={{
                            backgroundColor: '#ffff99',
                            padding: '1px 5px',
                            border: '1px solid #000',
                        }}
                    >
                        CGPA: 8.42
                    </b>
                </p>

                <br />

                <p>
                    My work focuses on developing web applications, exploring
                    frontend architecture, and building practical software
                    solutions. I am particularly interested in understanding
                    how systems work internally and applying that knowledge to
                    create efficient, maintainable applications.
                </p>

                <br />

                <p>
                    One of my key projects is{' '}
                    <Link to="/projects/software">El Nexo</Link>, a lightweight
                    frontend framework developed from scratch, accompanied by
                    a Developer Studio. I have also worked on machine learning
                    and data analytics projects, gaining experience in data
                    processing, model development, and application development.
                </p>

                <br />

                <p>
                    I continuously work on strengthening my technical skills
                    through hands-on projects, experimentation, and learning
                    new technologies. You can explore my{' '}
                    <Link to="/projects/software">software projects</Link>,
                    connect through the <Link to="/contact">contact form</Link>,
                    or download my resume below.
                </p>
            </div>

            <ResumeDownload />

            <div className="text-block">
                <h3>Technical Skills</h3>
                <br />

                <p>
                    <b>Programming Languages:</b> C++, Python, JavaScript,
                    TypeScript, SQL
                </p>

                <br />

                <p>
                    <b>Frontend Development:</b> HTML5, CSS3, React.js,
                    React Router, Vite, Tailwind CSS
                </p>

                <br />

                <p>
                    <b>Backend Development:</b> Node.js, Express.js, REST APIs,
                    PostgreSQL, MS SQL Server
                </p>

                <br />

                <p>
                    <b>Data Analytics & Machine Learning:</b> Excel, Power BI,
                    Pandas, NumPy, Scikit-learn, XGBoost, SHAP, Streamlit,
                    Plotly
                </p>

                <br />

                <p>
                    <b>Tools & Testing:</b> Git, GitHub, Vitest,
                    React Testing Library, Vercel, Render
                </p>
            </div>
        </div>
    );
};

export default About;
