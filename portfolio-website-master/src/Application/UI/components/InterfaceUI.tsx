
import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import UIEventBus from '../EventBus';
import InfoOverlay from './InfoOverlay';

interface InterfaceUIProps {}

const InterfaceUI: React.FC<InterfaceUIProps> = () => {
    const [initLoad, setInitLoad] = useState(true);
    const [visible, setVisible] = useState(false);
    const [loading, setLoading] = useState(true);
    const interfaceRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleLoadingDone = () => {
            setLoading(false);
        };

        UIEventBus.on('loadingScreenDone', handleLoadingDone);

        const element = document.getElementById('ui-interactive');

        if (element instanceof HTMLDivElement) {
            interfaceRef.current = element;
        }

        return () => {
            UIEventBus.remove('loadingScreenDone', handleLoadingDone);
        };
    }, []);

    const initMouseDownHandler = () => {
        setVisible(true);
        setInitLoad(false);
    };

    useEffect(() => {
        if (!loading && initLoad) {
            document.addEventListener('mousedown', initMouseDownHandler);

            return () => {
                document.removeEventListener(
                    'mousedown',
                    initMouseDownHandler
                );
            };
        }
    }, [loading, initLoad]);

    useEffect(() => {
        const handleEnterMonitor = () => {
            setVisible(false);
            setInitLoad(false);

            if (interfaceRef.current) {
                interfaceRef.current.style.pointerEvents = 'none';
            }
        };

        const handleLeftMonitor = () => {
            setVisible(true);

            if (interfaceRef.current) {
                interfaceRef.current.style.pointerEvents = 'auto';
            }
        };

        UIEventBus.on('enterMonitor', handleEnterMonitor);
        UIEventBus.on('leftMonitor', handleLeftMonitor);

        return () => {
            UIEventBus.remove('enterMonitor', handleEnterMonitor);
            UIEventBus.remove('leftMonitor', handleLeftMonitor);
        };
    }, []);

    return !loading ? (
        <motion.div
            initial="hide"
            variants={vars}
            animate={visible ? 'visible' : 'hide'}
            style={styles.wrapper}
            className="interface-wrapper"
            id="prevent-click"
        >
            <InfoOverlay visible={visible} />
        </motion.div>
    ) : null;
};

const vars = {
    visible: {
        opacity: 1,
        x: 0,
        transition: {
            duration: 0.5,
            delay: 0.3,
            ease: 'easeOut',
        },
    },
    hide: {
        x: -32,
        opacity: 0,
        transition: {
            duration: 0.3,
            ease: 'easeOut',
        },
    },
};

const styles: {
    wrapper: React.CSSProperties;
} = {
    wrapper: {
        width: '100%',
        display: 'flex',
        position: 'absolute',
        boxSizing: 'border-box',
    },
};

export default InterfaceUI;
