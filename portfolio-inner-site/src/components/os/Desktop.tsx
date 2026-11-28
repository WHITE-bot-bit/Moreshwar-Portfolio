
import React, { useCallback, useEffect, useState } from 'react';
import Colors from '../../constants/colors';
import ShowcaseExplorer from '../applications/ShowcaseExplorer';
import ShutdownSequence from './ShutdownSequence';
import Toolbar from './Toolbar';
import DesktopShortcut, { DesktopShortcutProps } from './DesktopShortcut';
import { IconName } from '../../assets/icons';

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
};

const Desktop: React.FC<DesktopProps> = () => {
    const [windows, setWindows] = useState<DesktopWindows>({});
    const [shortcuts, setShortcuts] = useState<DesktopShortcutProps[]>([]);
    const [shutdown, setShutdown] = useState(false);
    const [numShutdowns, setNumShutdowns] = useState(1);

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
