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
                    🧬 **El Nexo — Frontend Framework & Developer Studio** *⚡
                    Built from Scratch | JavaScript, HTML, CSS, Node.js,
                    Express.js, Cloudflare Workers AI, Vercel, Vitest* 🚀 What
                    if you could understand how a frontend framework works by
                    building one from the ground up? El Nexo is a lightweight
                    frontend framework inspired by the internal architecture of
                    modern rendering libraries, accompanied by an integrated
                    Developer Studio designed to make framework internals
                    visible, interactive, and easier to understand. 🧠 **Core
                    Framework Engine** - 🧩 Custom element creation with
                    JSX-style syntax. - 🌳 Virtual DOM representation and tree
                    construction. - ⚡ Efficient diffing and reconciliation
                    algorithms. - 🔄 Fiber-inspired architecture for incremental
                    rendering. - 🎣 Custom state and effect hooks. 🛸
                    **Developer Studio** - 💻 Live code playground for
                    experimenting with components. - 🔍 Component Explorer and
                    Fiber Inspector. - 🌳 Visualise rendering and reconciliation
                    activity. - 📊 Runtime and performance visualisation. - 🤖
                    Integrated Cloudflare Workers AI assistant for context-aware
                    code explanations. 🧪 **Engineering & Testing** 111
                    automated tests across 9 test files using Vitest, validating
                    core framework behaviour and Developer Studio functionality.
                    ⚙️ **Technology Stack** JavaScript • HTML • CSS • Node.js •
                    Express.js • Cloudflare Workers AI • Vercel • Vitest 👾
                    **Mission:** Explore the internals of frontend rendering,
                    not just use the framework — build it, inspect it, and
                    understand it.
                </p>

                <br />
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
                    🚀 Not just another portfolio — it's a digital workspace
                    waiting to be explored. Step into my virtual computer setup,
                    where a realistic 3D environment meets a custom-built,
                    Windows-inspired operating system. Navigate through my
                    developer journey, explore projects, discover technical
                    skills, and interact with a retro desktop experience brought
                    to life in the browser. 🛸 What's Inside the System? 👨‍🚀
                    About Me: Explore my background, journey, and developer
                    identity. 💻 Project Universe: Discover projects with
                    detailed descriptions, technology stacks, GitHub
                    repositories, and live demos. ⚙️ Tech Arsenal: Explore the
                    technologies and tools behind my work. 📡 Experience:
                    Navigate through my professional and learning journey. 👽
                    Contact Transmission: Send a message directly through the
                    portfolio contact system. Every submission is delivered to
                    the administrator's email inbox, including the visitor's
                    contact details, ready for a response. 🔧 Under the Hood
                    Three.js • React • TypeScript • JavaScript • WebGL • HTML •
                    CSS • Node.js • Express.js 🌌 The Experience Custom 3D
                    computer model, realistic textures and lighting, interactive
                    desktop windows, animated loading sequences, camera
                    controls, and a retro-inspired interface. Status: 🟢 Online
                    — System Ready for Exploration.
                </p>

                <br />

                <p>
                    Features include draggable and resizable application
                    windows, desktop shortcuts, interactive navigation, and
                    dedicated project showcase sections.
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
