
import React from 'react';
import ResumeDownload from '../ResumeDownload';

const SoftwareProjects: React.FC = () => {
    return (
        <div className="site-page-content">
            <h1>Software</h1>
            <h3>Projects</h3>
            <br />

            <p>
                A selection of my work across frontend engineering,
                software architecture, machine learning, and interactive
                web development.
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
                        Lightweight Frontend Framework & Developer Studio
                        | JavaScript, HTML, CSS, Node.js, Express.js,
                        Cloudflare Workers AI, Vercel, Vitest
                    </b>
                </p>

                <br />

                <p>
                    Designed and developed a lightweight frontend UI
                    framework from scratch, exploring the core concepts
                    behind modern rendering libraries. Implemented
                    element creation, a Virtual DOM, diffing and
                    reconciliation, and a Fiber-inspired rendering
                    architecture with state and effect hooks.
                </p>

                <br />

                <p>
                    Extended the framework with an integrated Developer
                    Studio featuring a live code playground, Component
                    Explorer, Fiber Inspector, and performance
                    visualisation. Integrated a Cloudflare Workers AI
                    assistant for context-aware code explanations.
                </p>

                <br />

                <p>
                    <b>Testing:</b> 111 passing automated tests across
                    9 test files using Vitest.
                </p>
            </div>

            {/* AI MSME CREDIT RISK ASSISTANT */}
            <div className="text-block">
                <div style={styles.projectHeader}>
                    <h2>AI MSME Credit Risk Assistant</h2>

                    <div style={styles.headerLinks}>
                        <a
                            href="https://github.com/WHITE-bot-bit/msme-credit-risk"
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
                        Financial Distress & Credit Risk Prediction
                        | Python, XGBoost, Scikit-learn, Pandas,
                        Streamlit, Plotly, SHAP
                    </b>
                </p>

                <br />

                <p>
                    Developed a machine learning application to assess
                    company financial distress using a benchmark dataset
                    containing 6,819 records, with an approximately
                    3.2% bankruptcy rate. Engineered 13 financial ratios
                    and compared Logistic Regression with three
                    XGBoost variants.
                </p>

                <br />

                <p>
                    Applied isotonic probability calibration,
                    reducing the validation Brier score from 0.0242
                    to 0.0204. Achieved a 0.948 ROC-AUC on the
                    held-out test set.
                </p>

                <br />

                <p>
                    Built an interactive Streamlit dashboard supporting
                    CSV upload and validation, Low/Medium/High risk
                    classification, Plotly analytics, CSV export,
                    and SHAP-based model explainability.
                </p>
            </div>

            {/* PORTFOLIO */}
            <div className="text-block">
                <div style={styles.projectHeader}>
                    <h2>3D Interactive OS Portfolio</h2>

                    <div style={styles.headerLinks}>
                        <a
                            href="https://github.com/WHITE-bot-bit/Portfolio"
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
                        Interactive Retro Desktop Portfolio
                        | React, TypeScript, CSS, Framer Motion
                    </b>
                </p>

                <br />

                <p>
                    Developed an interactive portfolio inspired by
                    classic desktop operating systems, combining a
                    retro interface with modern web technologies.
                </p>

                <br />

                <p>
                    Features include draggable and resizable
                    application windows, desktop shortcuts,
                    interactive navigation, and dedicated project
                    showcase sections.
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
