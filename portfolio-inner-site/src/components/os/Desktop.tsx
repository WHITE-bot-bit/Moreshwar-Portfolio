
import React, { useCallback, useEffect, useState } from 'react';
import Colors from '../../constants/colors';
import ShowcaseExplorer from '../applications/ShowcaseExplorer';
import ShutdownSequence from './ShutdownSequence';
import Toolbar from './Toolbar';
import DesktopShortcut, { DesktopShortcutProps } from './DesktopShortcut';
import { IconName } from '../../assets/icons';
import Credits from '../applications/Credits';

export interface DesktopProps {}

type ExtendedWindowAppProps<T> = T & WindowAppProps;

const APPLICATIONS: {
    [key: string]: {
        key: string;
        name: string;
        shortcutIcon: IconName;
        component: React.FC<ExtendedWindowAppProps<any>>;
    };
} = {
    showcase: {
        key: 'showcase',
        name: 'My Showcase',
        shortcutIcon: 'showcaseIcon',
        component: ShowcaseExplorer,
    },
    credits: {
        key: 'credits',
        name: 'Credits',
        shortcutIcon: 'credits',
        component: Credits,
    },
};

const Desktop: React.FC<DesktopProps> = () => {
    const [windows, setWindows] = useState<DesktopWindows>({});
    const [shortcuts, setShortcuts] = useState<DesktopShortcutProps[]>([]);
    const [shutdown, setShutdown] = useState(false);
    const [numShutdowns, setNumShutdowns] = useState(1);
    const [hasEntered, setHasEntered] = useState(false);
    const [bootStep, setBootStep] = useState(0);

    // Intro boot sequence
    useEffect(() => {
        const timers = [
            window.setTimeout(() => setBootStep(1), 650),
            window.setTimeout(() => setBootStep(2), 1400),
            window.setTimeout(() => setBootStep(3), 2150),
            window.setTimeout(() => setBootStep(4), 2900),
        ];

        return () => timers.forEach(window.clearTimeout);
    }, []);

    const removeWindow = useCallback((key: string) => {
        setWindows((prevWindows) => {
            const newWindows = { ...prevWindows };
            delete newWindows[key];
            return newWindows;
        });
    }, []);

    const minimizeWindow = useCallback((key: string) => {
        setWindows((prevWindows) => {
            const currentWindow = prevWindows[key];

            if (!currentWindow) return prevWindows;

            return {
                ...prevWindows,
                [key]: {
                    ...currentWindow,
                    minimized: true,
                },
            };
        });
    }, []);

    const onWindowInteract = useCallback((key: string) => {
        setWindows((prevWindows) => {
            const highestZIndex = Object.values(prevWindows).reduce(
                (highest, window) => Math.max(highest, window.zIndex),
                0
            );

            if (!prevWindows[key]) return prevWindows;

            return {
                ...prevWindows,
                [key]: {
                    ...prevWindows[key],
                    zIndex: highestZIndex + 1,
                },
            };
        });
    }, []);

    const addWindow = useCallback(
        (key: string, element: JSX.Element) => {
            setWindows((prevWindows) => {
                const highestZIndex = Object.values(prevWindows).reduce(
                    (highest, window) => Math.max(highest, window.zIndex),
                    0
                );

                const app = APPLICATIONS[key];

                return {
                    ...prevWindows,
                    [key]: {
                        zIndex: highestZIndex + 1,
                        minimized: false,
                        component: element,
                        name: app.name,
                        icon: app.shortcutIcon,
                    },
                };
            });
        },
        []
    );

    const toggleMinimize = useCallback((key: string) => {
        setWindows((prevWindows) => {
            const currentWindow = prevWindows[key];

            if (!currentWindow) return prevWindows;

            const highestZIndex = Object.values(prevWindows).reduce(
                (highest, window) => Math.max(highest, window.zIndex),
                0
            );

            const isActive =
                !currentWindow.minimized &&
                currentWindow.zIndex === highestZIndex;

            return {
                ...prevWindows,
                [key]: {
                    ...currentWindow,
                    minimized: isActive
                        ? true
                        : !currentWindow.minimized,
                    zIndex: highestZIndex + 1,
                },
            };
        });
    }, []);

    const startShutdown = useCallback(() => {
        setShutdown(true);
        setNumShutdowns((count) => count + 1);
    }, []);

    const rebootDesktop = useCallback(() => {
        setWindows({});
        setShutdown(false);
    }, []);

    useEffect(() => {
        if (shutdown) {
            const timeout = window.setTimeout(rebootDesktop, 0);
            return () => window.clearTimeout(timeout);
        }
    }, [shutdown, rebootDesktop]);

    useEffect(() => {
        const newShortcuts: DesktopShortcutProps[] = Object.values(
            APPLICATIONS
        ).map((app) => ({
            shortcutName: app.name,
            icon: app.shortcutIcon,
            onOpen: () => {
                addWindow(
                    app.key,
                    <app.component
                        onInteract={() => onWindowInteract(app.key)}
                        onMinimize={() => minimizeWindow(app.key)}
                        onClose={() => removeWindow(app.key)}
                        key={app.key}
                    />
                );
            },
        }));

        setShortcuts(newShortcuts);

        const showcase = newShortcuts.find(
            (shortcut) => shortcut.shortcutName === 'My Showcase'
        );

        showcase?.onOpen();
    }, [addWindow, onWindowInteract, minimizeWindow, removeWindow]);

    if (shutdown) {
        return (
            <ShutdownSequence
                setShutdown={setShutdown}
                numShutdowns={numShutdowns}
            />
        );
    }

    // Intro screen
    if (!hasEntered) {
        return (
            <div className="mg-intro" style={styles.intro}>
                <style>{`
                    @import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Playfair+Display:wght@500;600;700&display=swap');

                    .mg-intro {
                        position: relative;
                        overflow: hidden;
                        isolation: isolate;
                        background:
                            radial-gradient(ellipse at 78% 42%, rgba(17, 91, 58, .16), transparent 36%),
                            radial-gradient(ellipse at 12% 100%, rgba(0, 85, 48, .12), transparent 40%),
                            #050a08;
                        color: #eee9d9;
                        font-family: 'DM Mono', 'Courier New', monospace;
                    }

                    .mg-intro::before {
                        content: '';
                        position: absolute;
                        inset: 0;
                        z-index: -1;
                        pointer-events: none;
                        opacity: .12;
                        background: repeating-linear-gradient(
                            to bottom,
                            transparent 0px,
                            transparent 3px,
                            rgba(210, 255, 225, .18) 4px
                        );
                    }

                    .mg-intro::after {
                        content: '';
                        position: absolute;
                        inset: 0;
                        z-index: -1;
                        pointer-events: none;
                        background: radial-gradient(
                            ellipse,
                            transparent 52%,
                            rgba(0,0,0,.52) 100%
                        );
                    }

                    .mg-intro-main {
                        width: min(100%, 1040px);
                        margin: auto;
                        padding: 35px 0;
                        animation: mg-rise .9s ease both;
                    }

                    .mg-intro-heading {
                        font-family: 'Playfair Display', Georgia, serif;
                        font-size: clamp(48px, 7.5vw, 100px);
                        line-height: .91;
                        font-weight: 600;
                        letter-spacing: -3px;
                        margin: 18px 0 20px;
                        color: #eee9d9;
                    }

                    .mg-cursor {
                        display: inline-block;
                        width: .22em;
                        height: .72em;
                        margin-left: 9px;
                        background: #39e78b;
                        vertical-align: baseline;
                        animation: mg-blink 1s steps(2, start) infinite;
                    }

                    .mg-boot-row {
                        display: grid;
                        grid-template-columns: 9px 92px minmax(0, 1fr) 20px;
                        align-items: center;
                        column-gap: 12px;
                        width: 100%;
                        min-height: 34px;
                        box-sizing: border-box;
                        color: #777e75;
                        transition: color .35s ease;
                        font-size: 12px;
                    }

                    .mg-boot-row > span {
                        min-width: 0;
                    }

                    .mg-boot-row .mg-boot-message {
                        overflow-wrap: anywhere;
                    }

                    .mg-boot-row.status-row {
                        padding-top: 3px;
                        border-top: 1px solid rgba(91, 161, 117, .2);
                    }

                    .mg-boot-row.active {
                        color: #e8eadb;
                    }

                    .mg-boot-dot {
                        width: 9px;
                        height: 9px;
                        flex: 0 0 9px;
                        border: 1px solid #59665b;
                        border-radius: 50%;
                        box-sizing: border-box;
                    }

                    .mg-boot-row.active .mg-boot-dot {
                        background: #42ed91;
                        border-color: #42ed91;
                        box-shadow: 0 0 12px rgba(66,237,145,.65);
                    }

                    .mg-boot-check {
                        color: #42ed91;
                        margin-left: 5px;
                    }

                    .mg-ready {
                        display: inline-flex;
                        align-items: center;
                        justify-content: center;
                        width: fit-content;
                        min-width: 62px;
                        box-sizing: border-box;
                        white-space: nowrap;
                        color: #06100a;
                        background: #42ed91;
                        padding: 5px 10px;
                        border-radius: 3px;
                        font-size: 11px;
                        line-height: 1;
                        box-shadow: 0 0 12px rgba(66,237,145,.25);
                        animation: mg-ready-pulse 2.4s ease-in-out infinite;
                    }

                    @keyframes mg-ready-pulse {
                        0%, 100% { box-shadow: 0 0 8px rgba(66,237,145,.18); }
                        50% { box-shadow: 0 0 17px rgba(66,237,145,.42); }
                    }

                    .mg-enter {
                        position: relative;
                        display: inline-flex;
                        align-items: center;
                        justify-content: space-between;
                        gap: 35px;
                        min-width: 285px;
                        padding: 17px 22px;
                        margin-top: 27px;
                        color: #eee9d9;
                        border: 1px solid rgba(221, 235, 213, .55);
                        background: rgba(8, 25, 16, .42);
                        font-family: 'DM Mono', monospace;
                        font-size: 13px;
                        letter-spacing: 1.5px;
                        cursor: pointer;
                        transition: all .25s ease;
                    }

                    .mg-enter:hover:not(:disabled) {
                        color: #06100a;
                        background: #42ed91;
                        border-color: #42ed91;
                        box-shadow: 0 0 28px rgba(66,237,145,.22);
                    }

                    .mg-enter:disabled {
                        opacity: .45;
                        cursor: wait;
                    }

                    .mg-computer {
                        animation: mg-float 5s ease-in-out infinite;
                    }

                    .mg-wave {
                        animation: mg-wave 8s ease-in-out infinite alternate;
                        transform-origin: center;
                    }

                    .mg-reveal {
                        animation: mg-reveal .5s ease both;
                    }

                    @keyframes mg-rise {
                        from {
                            opacity: 0;
                            transform: translateY(16px);
                        }
                        to {
                            opacity: 1;
                            transform: translateY(0);
                        }
                    }

                    @keyframes mg-reveal {
                        from {
                            opacity: 0;
                            transform: translateY(7px);
                        }
                        to {
                            opacity: 1;
                            transform: translateY(0);
                        }
                    }

                    @keyframes mg-blink {
                        to {
                            visibility: hidden;
                        }
                    }

                    @keyframes mg-float {
                        0%, 100% {
                            transform: translateY(0);
                        }
                        50% {
                            transform: translateY(-8px);
                        }
                    }

                    @keyframes mg-wave {
                        from {
                            transform: translateX(-8px);
                        }
                        to {
                            transform: translateX(8px);
                        }
                    }

                    @media (max-width: 800px) {
                        .mg-boot-panel {
                            grid-template-columns: minmax(0, 1fr) !important;
                            gap: 14px !important;
                        }

                        .mg-boot-divider {
                            width: 100% !important;
                            height: 1px;
                        }

                        .mg-boot-folders {
                            display: grid !important;
                            grid-template-columns: repeat(2, minmax(0, 1fr));
                            min-width: 0 !important;
                        }
                    }

                    @media (max-width: 650px) {
                        .mg-intro-main {
                            padding: 20px 0;
                        }

                        .mg-intro-heading {
                            letter-spacing: -2px;
                        }

                        .mg-enter {
                            min-width: 240px;
                        }

                        .mg-intro-bottom {
                            gap: 12px;
                            font-size: 9px !important;
                        }

                        .mg-boot-row {
                            grid-template-columns: 8px 76px minmax(0, 1fr) 16px;
                            column-gap: 7px;
                            font-size: 10px;
                        }

                        .mg-boot-dot {
                            width: 8px;
                            height: 8px;
                        }
                    }

                    @media (prefers-reduced-motion: reduce) {
                        .mg-intro *,
                        .mg-intro *::before,
                        .mg-intro *::after {
                            animation-duration: .01ms !important;
                            animation-iteration-count: 1 !important;
                            transition-duration: .01ms !important;
                        }
                    }
                `}</style>

                <div style={styles.introTop}>
                    <div style={styles.introBrand}>
                        <span style={styles.introMonogram}>M</span>
                        <span>MG / PERSONAL PORTFOLIO</span>
                    </div>
                    <span>2026</span>
                </div>

                <main className="mg-intro-main">
                    <div style={styles.introHero}>
                        <div style={styles.introLeft}>
                            <div style={styles.introEyebrow}>
                                <span style={{ color: '#42ed91' }}>&gt;</span>
                                {' '}
                                booting{' '}
                                <span style={{ color: '#42ed91' }}>
                                    moreshwarOS
                                </span>
                                {' '}...
                            </div>

                            <h1 className="mg-intro-heading">
                                Moreshwar
                                <br />
                                Gaidhane
                                <span style={{ color: '#42ed91' }}>.</span>
                                <span className="mg-cursor" />
                            </h1>

                            <p style={styles.introDescription}>
                                Software Engineer · Building for the Web
                            </p>
                        </div>

                        <div
                            className="mg-computer"
                            style={styles.computerWrap}
                        >
                            <svg
                                viewBox="0 0 300 230"
                                width="100%"
                                role="img"
                                aria-label="Pixel art computer illustration"
                            >
                                <defs>
                                    <filter id="mg-glow">
                                        <feGaussianBlur
                                            stdDeviation="3"
                                            result="blur"
                                        />
                                        <feMerge>
                                            <feMergeNode in="blur" />
                                            <feMergeNode in="SourceGraphic" />
                                        </feMerge>
                                    </filter>
                                </defs>

                                <g
                                    fill="none"
                                    stroke="#b8d9b8"
                                    strokeWidth="2"
                                >
                                    <path d="M72 155 L215 155 L240 174 L94 174 Z" />
                                    <path d="M88 151 L102 135 L225 135 L211 151 Z" />
                                    <path d="M92 136 L217 136 L217 53 L92 53 Z" />
                                    <path d="M100 61 L209 61 L209 128 L100 128 Z" />
                                    <path d="M217 66 L238 79 L238 145 L217 136" />
                                    <path d="M104 145 L207 145" />
                                    <path d="M109 151 L115 151 M121 151 L127 151 M133 151 L139 151 M145 151 L151 151 M157 151 L163 151 M169 151 L175 151 M181 151 L187 151" />
                                </g>

                                <rect
                                    x="108"
                                    y="70"
                                    width="93"
                                    height="49"
                                    fill="#0a1a10"
                                    stroke="#42ed91"
                                    strokeWidth="1"
                                />

                                <text
                                    x="154"
                                    y="105"
                                    fill="#eee9d9"
                                    fontSize="31"
                                    textAnchor="middle"
                                    fontFamily="Georgia"
                                >
                                    M
                                </text>

                                <g
                                    stroke="#42ed91"
                                    fill="none"
                                    opacity=".75"
                                >
                                    <path d="M34 190 L270 190 L248 205 L54 205 Z" />
                                    <path d="M154 190 L154 205" />
                                    <path d="M88 190 L88 205 M122 190 L122 205 M190 190 L190 205 M224 190 L224 205" />
                                    <path d="M55 197 L249 197" />
                                    <circle
                                        cx="242"
                                        cy="38"
                                        r="3"
                                        fill="#42ed91"
                                    />
                                    <path d="M242 28 V18 M232 38 H222" />
                                </g>

                                <g
                                    fill="#42ed91"
                                    filter="url(#mg-glow)"
                                >
                                    <circle cx="105" cy="66" r="2" />
                                    <circle cx="196" cy="66" r="2" />
                                </g>
                            </svg>
                        </div>
                    </div>

                    <div
                        className="mg-boot-panel"
                        style={styles.bootPanel}
                    >
                        <div style={styles.bootLeft}>
                            {[
                                {
                                    label: 'System',
                                    message: 'Initializing modules ...',
                                    step: 1,
                                },
                                {
                                    label: 'Portfolio',
                                    message: 'Loading projects ...',
                                    step: 2,
                                },
                                {
                                    label: 'Workspace',
                                    message: 'Preparing environment ...',
                                    step: 3,
                                },
                            ].map((item) => (
                                <div
                                    className={`mg-boot-row ${
                                        bootStep >= item.step
                                            ? 'active mg-reveal'
                                            : ''
                                    }`}
                                    key={item.label}
                                >
                                    <span className="mg-boot-dot" />
                                    <span style={styles.bootLabel}>
                                        {item.label}
                                    </span>
                                    <span className="mg-boot-message" style={styles.bootMessage}>
                                        {bootStep >= item.step
                                            ? item.message
                                            : 'Waiting ...'}
                                    </span>

                                    {bootStep >= item.step && (
                                        <span className="mg-boot-check">
                                            ✓
                                        </span>
                                    )}
                                </div>
                            ))}

                            <div
                                className={`mg-boot-row status-row ${
                                    bootStep >= 4
                                        ? 'active mg-reveal'
                                        : ''
                                }`}
                            >
                                <span className="mg-boot-dot" />
                                <span style={styles.bootLabel}>Status</span>
                                <span className="mg-boot-message" style={styles.bootMessage}>
                                    {bootStep >= 4 ? (
                                        <span className="mg-ready">
                                            READY
                                        </span>
                                    ) : (
                                        'Waiting ...'
                                    )}
                                </span>
                            </div>
                        </div>

                        <div
                            className="mg-boot-divider"
                            style={styles.bootDivider}
                        />

                        <div
                            className="mg-boot-folders"
                            style={styles.bootFolders}
                        >
                            {[
                                'Projects',
                                'Experience',
                                'Skills',
                                'About',
                            ].map((folder) => (
                                <div
                                    style={styles.folderRow}
                                    key={folder}
                                >
                                    <span style={{ color: '#d9c779' }}>
                                        ▱
                                    </span>
                                    <span>{folder}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div style={styles.enterWrap}>
                        <button
                            className="mg-enter"
                            onClick={() => setHasEntered(true)}
                            disabled={bootStep < 4}
                        >
                            <span>[</span>
                            <span>ENTER WORKSPACE</span>
                            <span>↗</span>
                        </button>
                    </div>

                    <svg
                        className="mg-wave"
                        viewBox="0 0 1000 85"
                        preserveAspectRatio="none"
                        style={styles.wave}
                        aria-hidden="true"
                    >
                        <path
                            d="M0 55 C100 5 150 80 250 42 S400 10 500 48 S700 75 800 35 S920 12 1000 45"
                            fill="none"
                            stroke="#1b9e65"
                            strokeWidth="1"
                            strokeDasharray="2 5"
                        />
                        <path
                            d="M0 65 C100 15 150 90 250 52 S400 20 500 58 S700 85 800 45 S920 22 1000 55"
                            fill="none"
                            stroke="#1b9e65"
                            strokeWidth="1"
                            strokeDasharray="2 5"
                            opacity=".45"
                        />
                    </svg>
                </main>

                <div
                    className="mg-intro-bottom"
                    style={styles.introBottom}
                >
                    <div style={styles.footerBrand}>
                        <span style={styles.footerBars}>▮▮▮▮</span>
                        <span>DESIGNED & BUILT BY MORESHWAR</span>
                    </div>

                    <div style={styles.footerStatus}>
                        <span>
                            STATUS: {bootStep >= 4 ? 'READY' : 'INITIALIZING'}
                        </span>
                        <span style={styles.statusLight} />
                    </div>
                </div>
            </div>
        );
    }

    // Existing Windows desktop
    return (
        <div style={styles.desktop}>
            {Object.keys(windows).map((key) => {
                const element = windows[key].component;

                if (!element) return null;

                return (
                    <div
                        key={`win-${key}`}
                        style={{
                            zIndex: windows[key].zIndex,
                            ...(windows[key].minimized
                                ? styles.minimized
                                : {}),
                        }}
                    >
                        {React.cloneElement(element, {
                            key,
                            onInteract: () => onWindowInteract(key),
                            onClose: () => removeWindow(key),
                        })}
                    </div>
                );
            })}

            <div style={styles.shortcuts}>
                {shortcuts.map((shortcut, index) => (
                    <div
                        style={{
                            ...styles.shortcutContainer,
                            top: index * 104,
                        }}
                        key={shortcut.shortcutName}
                    >
                        <DesktopShortcut
                            icon={shortcut.icon}
                            shortcutName={shortcut.shortcutName}
                            onOpen={shortcut.onOpen}
                        />
                    </div>
                ))}
            </div>

            <Toolbar
                windows={windows}
                toggleMinimize={toggleMinimize}
                shutdown={startShutdown}
            />
        </div>
    );
};

const styles: StyleSheetCSS = {
    intro: {
        minHeight: '100vh',
        width: '100%',
        boxSizing: 'border-box',
        backgroundColor: '#050a08',
        color: '#eee9d9',
        fontFamily: "'Courier New', monospace",
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '30px 5%',
    },
    introTop: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        color: '#b4b8a9',
        fontSize: 12,
        letterSpacing: 1.5,
        borderBottom: '1px solid rgba(180, 220, 180, .22)',
        paddingBottom: 14,
    },
    introBrand: {
        display: 'flex',
        alignItems: 'center',
        gap: 22,
    },
    introMonogram: {
        fontFamily: 'Georgia, serif',
        fontSize: 25,
        fontWeight: 700,
        color: '#eee9d9',
    },
    introHero: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 25,
        flexWrap: 'wrap',
    },
    introLeft: {
        flex: '1 1 480px',
        minWidth: 0,
    },
    introEyebrow: {
        fontSize: 13,
        letterSpacing: 1,
        color: '#d1d8c9',
        marginBottom: 20,
    },
    introDescription: {
        color: '#d2d2c5',
        fontSize: 14,
        letterSpacing: .3,
        marginTop: 20,
    },
    computerWrap: {
        width: 'min(29%, 270px)',
        minWidth: 150,
        margin: '10px auto',
    },
    bootPanel: {
        display: 'grid',
        gridTemplateColumns: 'minmax(0, 1fr) 1px 150px',
        alignItems: 'stretch',
        columnGap: 24,
        padding: '18px 22px',
        marginTop: 25,
        border: '1px solid rgba(91, 161, 117, .48)',
        borderRadius: 12,
        backgroundColor: 'rgba(4, 20, 12, .58)',
        boxSizing: 'border-box',
    },
    bootLeft: {
        minWidth: 0,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        gap: 4,
    },
    bootLabel: {
        width: 'auto',
        color: '#b9c4b7',
        whiteSpace: 'nowrap',
    },
    bootMessage: {
        minWidth: 0,
        color: '#e5e8dc',
    },
    bootDivider: {
        width: 1,
        minHeight: 100,
        backgroundColor: 'rgba(66, 237, 145, .5)',
    },
    bootFolders: {
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        gap: 10,
        minWidth: 0,
        color: '#d6d9ca',
        fontSize: 13,
    },
    folderRow: {
        display: 'flex',
        alignItems: 'center',
        gap: 12,
    },
    enterWrap: {
        display: 'flex',
        justifyContent: 'center',
        padding: '4px 0 8px',
    },
    wave: {
        width: '100%',
        height: 55,
        opacity: .75,
        marginTop: -15,
        pointerEvents: 'none',
    },
    introBottom: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        color: '#c0c6b9',
        fontSize: 11,
        letterSpacing: 1,
        borderTop: '1px solid rgba(180, 220, 180, .28)',
        paddingTop: 14,
        gap: 15,
    },
    footerBrand: {
        display: 'flex',
        alignItems: 'center',
        gap: 14,
    },
    footerBars: {
        color: '#42ed91',
        letterSpacing: -2,
    },
    footerStatus: {
        display: 'flex',
        alignItems: 'center',
        gap: 12,
    },
    statusLight: {
        width: 9,
        height: 9,
        borderRadius: '50%',
        backgroundColor: '#42ed91',
        boxShadow: '0 0 12px rgba(66,237,145,.7)',
    },
    desktop: {
        minHeight: '100%',
        flex: 1,
        backgroundColor: Colors.turquoise,
    },
    shortcutContainer: {
        position: 'absolute',
    },
    shortcuts: {
        position: 'absolute',
        top: 16,
        left: 6,
    },
    minimized: {
        pointerEvents: 'none',
        opacity: 0,
    },
};

export default Desktop;
