
import React, { useEffect, useRef, useState } from 'react';
import { motion, type MotionStyle } from 'framer-motion';
import UIEventBus from '../EventBus';

const HELP_TEXT = 'Click anywhere to begin';

type HelpPromptProps = {};

const HelpPrompt: React.FC<HelpPromptProps> = () => {
    const [helpText, setHelpText] = useState('');
    const [visible, setVisible] = useState(true);
    const visRef = useRef(visible);

    useEffect(() => {
        let typingTimer: ReturnType<typeof setTimeout>;
        let initialTimer: ReturnType<typeof setTimeout>;

        const typeHelpText = (i: number, curText: string) => {
            if (i < HELP_TEXT.length && visRef.current) {
                typingTimer = setTimeout(() => {
                    window.postMessage(
                        {
                            type: 'keydown',
                            key: `_AUTO_${HELP_TEXT[i]}`,
                        },
                        '*'
                    );

                    const nextText = curText + HELP_TEXT[i];
                    setHelpText(nextText);
                    typeHelpText(i + 1, nextText);
                }, Math.random() * 120 + 50);
            }
        };

        const handleMouseDown = () => {
            setVisible(false);
        };

        const handleEnterMonitor = () => {
            setVisible(false);
        };

        initialTimer = setTimeout(() => {
            typeHelpText(0, '');
        }, 500);

        document.addEventListener('mousedown', handleMouseDown);
        UIEventBus.on('enterMonitor', handleEnterMonitor);

        return () => {
            clearTimeout(initialTimer);
            clearTimeout(typingTimer);

            document.removeEventListener('mousedown', handleMouseDown);
            UIEventBus.remove('enterMonitor', handleEnterMonitor);
        };
    }, []);

    useEffect(() => {
        visRef.current = visible;

        if (!visible) {
            window.postMessage(
                { type: 'keydown', key: '_AUTO_' },
                '*'
            );
        }
    }, [visible]);

    return helpText.length > 0 ? (
        <motion.div
            variants={vars}
            animate={visible ? 'visible' : 'hide'}
            style={styles.container}
        >
            <p>{helpText}</p>

            <div style={styles.blinkingContainer}>
                <div className="blinking-cursor" />
            </div>
        </motion.div>
    ) : null;
};

const vars = {
    visible: {
        opacity: 1,
    },
    hide: {
        y: 12,
        opacity: 0,
        transition: {
            duration: 0.5,
            ease: 'easeOut',
        },
    },
};

const styles: {
    container: MotionStyle;
    blinkingContainer: React.CSSProperties;
} = {
    container: {
        position: 'absolute',
        bottom: 64,
        background: 'black',
        padding: 4,
        paddingLeft: 16,
        paddingRight: 16,
        textAlign: 'center',
        display: 'flex',
        alignItems: 'flex-end',
    },

    blinkingContainer: {
        marginLeft: 8,
        paddingBottom: 2,
        paddingRight: 4,
    },
};

export default HelpPrompt;
