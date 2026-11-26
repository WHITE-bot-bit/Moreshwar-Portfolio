
import React from 'react';
import ResumeDownload from './ResumeDownload';

const Experience: React.FC = () => {
    return (
        <div className="site-page-content">
            <ResumeDownload />

            <div style={styles.headerContainer}>
                <div style={styles.header}>
                    <div style={styles.headerRow}>
                        <h1>Imarticus Learning</h1>
                    </div>

                    <div style={styles.headerRow}>
                        <h3>Data Analytics Intern</h3>
                        <b>September 2026 – Present</b>
                    </div>
                </div>
            </div>

            <div className="text-block">
                <p>
                    Working with business datasets to develop practical
                    data analysis skills, transform raw information, and
                    communicate insights through analytical tools.
                </p>

                <br />

                <h3>Responsibilities</h3>
                <br />

                <ul>
                    <li>
                        <p>
                            Clean, transform, and analyse multi-table
                            business datasets using SQL and Excel.
                        </p>
                    </li>

                    <li>
                        <p>
                            Develop interactive Power BI dashboards
                            to present business metrics and analytical
                            findings.
                        </p>
                    </li>

                    <li>
                        <p>
                            Perform exploratory data analysis (EDA)
                            and validate datasets to improve data
                            quality and reliability.
                        </p>
                    </li>

                    <li>
                        <p>
                            Apply data analysis techniques as part of
                            practical assignments and capstone
                            project preparation.
                        </p>
                    </li>
                </ul>

                <br />

                <p>
                    <b>Tools:</b> SQL, Microsoft Excel, Power BI
                </p>

                <p>
                    <b>Status:</b> Ongoing
                </p>
            </div>
        </div>
    );
};

const styles: StyleSheetCSS = {
    header: {
        flexDirection: 'column',
        justifyContent: 'space-between',
        width: '100%',
    },
    headerContainer: {
        alignItems: 'flex-end',
        width: '100%',
        justifyContent: 'center',
    },
    headerRow: {
        justifyContent: 'space-between',
        alignItems: 'flex-end',
    },
};

export default Experience;
