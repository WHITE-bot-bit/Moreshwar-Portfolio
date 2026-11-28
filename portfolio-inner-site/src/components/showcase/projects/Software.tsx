import React from 'react';
import ResumeDownload from '../ResumeDownload';

const SoftwareProjects: React.FC = () => {
    return (
        <div className="site-page-content">
            <h1>Software</h1>
            <h3>Projects</h3>
            <br />

            <p>
                A selection of my work across frontend engineering, software
                architecture, machine learning, and interactive web development.
            </p>

            <br />
            <ResumeDownload />
            <br />

            {/* EL NEXO */}
            <div className="text-block">
                <div style={styles.projectHeader}>
                    <h2>El Nexo</h2>

                    <div style={styles.headerLinks}>
                        <a
                            href="https://el-nexo-developer-studio.vercel.app/"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <h4>[Live Demo]</h4>
                        </a>

                        <a
                            href="https://github.com/WHITE-bot-bit/El-Nexo"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <h4>[GitHub]</h4>
                        </a>
                    </div>
                </div>

                <br />

                <p>
                    <b>
                        Lightweight Frontend Framework & Developer Studio |
                        JavaScript, HTML, CSS, Node.js, Express.js, Cloudflare
                        Workers AI, Vercel, Vitest
                    </b>
                </p>

                <br />

                <p>
                    Designed and developed a lightweight frontend UI framework
                    from scratch, exploring the core concepts behind modern
                    rendering libraries. Implemented element creation, a Virtual
                    DOM, diffing and reconciliation, and a Fiber-inspired
                    rendering architecture with state and effect hooks.
                </p>

                <br />

                <p>
                    Extended the framework with an integrated Developer Studio
                    featuring a live code playground, Component Explorer, Fiber
                    Inspector, and performance visualisation. Integrated a
                    Cloudflare Workers AI assistant for context-aware code
                    explanations.
                </p>

                <br />

                <p>
                    <b>Testing:</b> 111 passing automated tests across 9 test
                    files using Vitest.
                </p>
            </div>

            {/* PORTFOLIO */}
            <div className="text-block">
                <div style={styles.projectHeader}>
                    <h2>3D Interactive Portfolio</h2>

                    <div style={styles.headerLinks}>
                        <a
                            href="https://moreshwar-3d-portfolio-three.vercel.app/"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <h4>[Live]</h4>
                        </a>
                        <a
                            href="https://github.com/WHITE-bot-bit/Moreshwar-Portfolio"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <h4>[GitHub]</h4>
                        </a>
                    </div>
                </div>

                <br />

                <p>
                    <b>
                        👾 3D Interactive OS Portfolio 🖥️ Immersive 3D
                        Experience | React, TypeScript, Three.js, WebGL
                    </b>
                </p>

                <br />

                <p>
                    🖥️ **An Interactive 3D Developer Portfolio** A digital
                    workspace designed to present my development journey through
                    an immersive 3D computer environment and a custom
                    Windows-inspired operating system. **Explore the
                    Experience** - 👨‍💻 **About:** My background, skills, and
                    professional journey. - 🚀 **Projects:** Detailed showcases
                    with technologies, GitHub repositories, and live demos. - ⚙️
                    **Technology:** Tools and frameworks behind my work. - 📡
                    **Contact:** Submit a message directly to my inbox. **Built
                    With:** Three.js • React • TypeScript • JavaScript • WebGL •
                    Node.js • Express.js **Key Features:** Custom 3D computer
                    model, interactive desktop interface, animated loading
                    experience, and immersive navigation. 👾 **System Online —
                    Explore Beyond the Ordinary.**
                </p>

                <br />

                <p>
                    Built an immersive 3D portfolio featuring a realistic
                    computer setup, interactive camera controls, and a custom
                    Windows-inspired desktop running inside the virtual monitor.
                    Visitors can explore my projects, experience, and skills
                    through an interactive retro interface.
                </p>
            </div>
        </div>
    );
};

const styles: StyleSheetCSS = {
    projectHeader: {
        justifyContent: 'space-between',
        alignItems: 'baseline',
        width: '100%',
        flexWrap: 'wrap',
        gap: 12,
    },
    headerLinks: {
        gap: 16,
        alignItems: 'center',
    },
};

export default SoftwareProjects;
