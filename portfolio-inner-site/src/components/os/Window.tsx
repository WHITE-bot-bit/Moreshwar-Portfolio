
import React, { useEffect, useRef, useState } from 'react';
import { IconName } from '../../assets/icons';
import colors from '../../constants/colors';
import Colors from '../../constants/colors';
import Icon from '../general/Icon';
import Button from './Button';
import DragIndicator from './DragIndicator';
import ResizeIndicator from './ResizeIndicator';

const TASKBAR_HEIGHT = 40;
const MIN_WINDOW_WIDTH = 520;
const MIN_WINDOW_HEIGHT = 220;

export interface WindowProps {
    closeWindow: () => void;
    minimizeWindow: () => void;
    onInteract: () => void;
    width: number;
    height: number;
    top: number;
    left: number;
    windowTitle?: string;
    bottomLeftText?: string;
    rainbow?: boolean;
    windowBarColor?: string;
    windowBarIcon?: IconName;
    onWidthChange?: (width: number) => void;
    onHeightChange?: (height: number) => void;
}

const Window: React.FC<WindowProps> = (props) => {
    const windowRef = useRef<HTMLDivElement>(null);
    const dragRef = useRef<HTMLDivElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);
    const resizeRef = useRef<HTMLDivElement>(null);

    const dragProps = useRef<{
        dragStartX: number;
        dragStartY: number;
    } | null>(null);

    const lastClickInside = useRef(false);

    const [top, setTop] = useState(props.top);
    const [left, setLeft] = useState(props.left);

    const [width, setWidth] = useState(props.width);
    const [height, setHeight] = useState(props.height);

    const [contentWidth, setContentWidth] = useState(props.width);
    const [contentHeight, setContentHeight] = useState(props.height);

    const [windowActive, setWindowActive] = useState(true);
    const [isMaximized, setIsMaximized] = useState(false);

    const [preMaxSize, setPreMaxSize] = useState({
        width: props.width,
        height: props.height,
        top: props.top,
        left: props.left,
    });

    const [isDragging, setIsDragging] = useState(false);
    const [isResizing, setIsResizing] = useState(false);

    const startResize = (event: React.MouseEvent) => {
        if (isMaximized) return;

        event.preventDefault();
        setIsResizing(true);

        window.addEventListener('mousemove', onResize);
        window.addEventListener('mouseup', stopResize);
    };

    const onResize = (event: MouseEvent) => {
        if (!resizeRef.current) return;

        const curWidth = event.clientX - left;
        const curHeight = event.clientY - top;

        if (curWidth > MIN_WINDOW_WIDTH) {
            resizeRef.current.style.width = `${curWidth}px`;
        }

        if (curHeight > MIN_WINDOW_HEIGHT) {
            resizeRef.current.style.height = `${curHeight}px`;
        }

        resizeRef.current.style.opacity = '1';
    };

    const stopResize = () => {
        if (resizeRef.current) {
            const newWidth = parseFloat(resizeRef.current.style.width);
            const newHeight = parseFloat(resizeRef.current.style.height);

            if (newWidth) setWidth(newWidth);
            if (newHeight) setHeight(newHeight);

            resizeRef.current.style.opacity = '0';
        }

        setIsResizing(false);

        window.removeEventListener('mousemove', onResize);
        window.removeEventListener('mouseup', stopResize);
    };

    const startDrag = (event: React.MouseEvent) => {
        if (isMaximized) return;

        event.preventDefault();

        setIsDragging(true);

        dragProps.current = {
            dragStartX: event.clientX,
            dragStartY: event.clientY,
        };

        window.addEventListener('mousemove', onDrag);
        window.addEventListener('mouseup', stopDrag);
    };

    const getXYFromDragProps = (
        clientX: number,
        clientY: number
    ): { x: number; y: number } => {
        if (!dragProps.current) {
            return { x: left, y: top };
        }

        const { dragStartX, dragStartY } = dragProps.current;

        return {
            x: Math.max(0, clientX - dragStartX + left),
            y: Math.max(0, clientY - dragStartY + top),
        };
    };

    const onDrag = (event: MouseEvent) => {
        if (!dragRef.current) return;

        const { x, y } = getXYFromDragProps(
            event.clientX,
            event.clientY
        );

        dragRef.current.style.transform = `translate(${x}px, ${y}px)`;
        dragRef.current.style.opacity = '1';
    };

    const stopDrag = (event: MouseEvent) => {
        const { x, y } = getXYFromDragProps(
            event.clientX,
            event.clientY
        );

        setTop(y);
        setLeft(x);
        setIsDragging(false);

        window.removeEventListener('mousemove', onDrag);
        window.removeEventListener('mouseup', stopDrag);
    };

    useEffect(() => {
        if (dragRef.current) {
            dragRef.current.style.transform = `translate(${left}px, ${top}px)`;
        }
    }, [left, top]);

    useEffect(() => {
        if (contentRef.current) {
            setContentWidth(
                contentRef.current.getBoundingClientRect().width
            );
            setContentHeight(
                contentRef.current.getBoundingClientRect().height
            );
        }
    }, [width, height]);

    useEffect(() => {
        props.onWidthChange?.(contentWidth);
    }, [contentWidth, props.onWidthChange]);

    useEffect(() => {
        props.onHeightChange?.(contentHeight);
    }, [contentHeight, props.onHeightChange]);

    const maximize = () => {
        if (isMaximized) {
            setWidth(preMaxSize.width);
            setHeight(preMaxSize.height);
            setTop(preMaxSize.top);
            setLeft(preMaxSize.left);
            setIsMaximized(false);
            return;
        }

        setPreMaxSize({
            width,
            height,
            top,
            left,
        });

        // Leave room for the Windows taskbar at the bottom.
        setWidth(window.innerWidth);
        setHeight(Math.max(200, window.innerHeight - TASKBAR_HEIGHT));
        setTop(0);
        setLeft(0);
        setIsMaximized(true);
    };

    useEffect(() => {
        const handleWindowResize = () => {
            if (isMaximized) {
                setWidth(window.innerWidth);
                setHeight(
                    Math.max(200, window.innerHeight - TASKBAR_HEIGHT)
                );
            }
        };

        window.addEventListener('resize', handleWindowResize);

        return () => {
            window.removeEventListener('resize', handleWindowResize);
        };
    }, [isMaximized]);

    const onCheckClick = () => {
        setWindowActive(lastClickInside.current);
        lastClickInside.current = false;
    };

    useEffect(() => {
        window.addEventListener('mousedown', onCheckClick);

        return () => {
            window.removeEventListener('mousedown', onCheckClick);
        };
    }, []);

    useEffect(() => {
        return () => {
            window.removeEventListener('mousemove', onDrag);
            window.removeEventListener('mouseup', stopDrag);
            window.removeEventListener('mousemove', onResize);
            window.removeEventListener('mouseup', stopResize);
        };
    }, []);

    const onWindowInteract = () => {
        props.onInteract();
        setWindowActive(true);
        lastClickInside.current = true;
    };

    return (
        <div onMouseDown={onWindowInteract} style={styles.container}>
            <div
                ref={windowRef}
                style={Object.assign({}, styles.window, {
                    width,
                    height,
                    top,
                    left,
                })}
            >
                <div style={styles.windowBorderOuter}>
                    <div style={styles.windowBorderInner}>
                        <div
                            style={styles.dragHitbox}
                            onMouseDown={startDrag}
                        />

                        <div
                            className={props.rainbow ? 'rainbow-wrapper' : ''}
                            style={Object.assign(
                                {},
                                styles.topBar,
                                props.windowBarColor && {
                                    backgroundColor: props.windowBarColor,
                                },
                                !windowActive && {
                                    backgroundColor: Colors.darkGray,
                                }
                            )}
                        >
                            <div style={styles.windowHeader}>
                                {props.windowBarIcon ? (
                                    <Icon
                                        icon={props.windowBarIcon}
                                        style={Object.assign(
                                            {},
                                            styles.windowBarIcon,
                                            !windowActive && { opacity: 0.5 }
                                        )}
                                        size={16}
                                    />
                                ) : (
                                    <div style={{ width: 16 }} />
                                )}

                                <p
                                    style={
                                        windowActive
                                            ? {}
                                            : { color: colors.lightGray }
                                    }
                                    className="showcase-header"
                                >
                                    {props.windowTitle}
                                </p>
                            </div>

                            <div style={styles.windowTopButtons}>
                                <Button
                                    icon="minimize"
                                    onClick={props.minimizeWindow}
                                />
                                <Button
                                    icon="maximize"
                                    onClick={maximize}
                                />
                                <div style={{ paddingLeft: 2 }}>
                                    <Button
                                        icon="close"
                                        onClick={props.closeWindow}
                                    />
                                </div>
                            </div>
                        </div>

                        <div style={styles.contentOuter}>
                            <div style={styles.contentInner}>
                                <div
                                    style={styles.content}
                                    ref={contentRef}
                                >
                                    {props.children}
                                </div>
                            </div>
                        </div>

                        <div
                            onMouseDown={startResize}
                            style={styles.resizeHitbox}
                        />

                        <div style={styles.bottomBar}>
                            <div
                                style={Object.assign({}, styles.insetBorder, {
                                    flex: 5 / 7,
                                    alignItems: 'center',
                                })}
                            >
                                <p
                                    style={{
                                        fontSize: 12,
                                        marginLeft: 4,
                                        fontFamily: 'MSSerif',
                                    }}
                                >
                                    {props.bottomLeftText}
                                </p>
                            </div>

                            <div
                                style={Object.assign(
                                    {},
                                    styles.insetBorder,
                                    styles.bottomSpacer
                                )}
                            />

                            <div
                                style={Object.assign(
                                    {},
                                    styles.insetBorder,
                                    styles.bottomSpacer
                                )}
                            />

                            <div
                                style={Object.assign(
                                    {},
                                    styles.insetBorder,
                                    styles.bottomResizeContainer
                                )}
                            >
                                <div style={{ alignItems: 'flex-end' }}>
                                    <Icon size={12} icon="windowResize" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div
                style={
                    !isResizing
                        ? {
                              zIndex: -10000,
                              pointerEvents: 'none',
                          }
                        : {
                              zIndex: 1000,
                              cursor: 'nwse-resize',
                              mixBlendMode: 'difference',
                          }
                }
            >
                <ResizeIndicator
                    top={top}
                    left={left}
                    width={width}
                    height={height}
                    resizeRef={resizeRef}
                />
            </div>

            <div
                style={
                    !isDragging
                        ? {
                              zIndex: -10000,
                              pointerEvents: 'none',
                          }
                        : {
                              zIndex: 1000,
                              cursor: 'move',
                              mixBlendMode: 'difference',
                          }
                }
            >
                <DragIndicator
                    width={width}
                    height={height}
                    dragRef={dragRef}
                />
            </div>
        </div>
    );
};

const styles: StyleSheetCSS = {
    container: {
        position: 'relative',
    },
    window: {
        backgroundColor: Colors.lightGray,
        position: 'absolute',
    },
    dragHitbox: {
        position: 'absolute',
        width: 'calc(100% - 70px)',
        height: 48,
        zIndex: 10000,
        top: -8,
        left: -4,
        cursor: 'move',
    },
    windowBorderOuter: {
        border: `1px solid ${Colors.black}`,
        borderTopColor: colors.lightGray,
        borderLeftColor: colors.lightGray,
        flex: 1,
    },
    windowBorderInner: {
        border: `1px solid ${Colors.darkGray}`,
        borderTopColor: colors.white,
        borderLeftColor: colors.white,
        flex: 1,
        padding: 2,
        flexDirection: 'column',
    },
    resizeHitbox: {
        position: 'absolute',
        width: 60,
        height: 60,
        bottom: -20,
        right: -20,
        cursor: 'nwse-resize',
    },
    topBar: {
        backgroundColor: Colors.blue,
        width: '100%',
        height: 20,
        alignItems: 'center',
        paddingRight: 2,
        boxSizing: 'border-box',
    },
    contentOuter: {
        border: `1px solid ${Colors.white}`,
        borderTopColor: colors.darkGray,
        borderLeftColor: colors.darkGray,
        flexGrow: 1,
        marginTop: 8,
        marginBottom: 8,
        overflow: 'hidden',
    },
    contentInner: {
        border: `1px solid ${Colors.lightGray}`,
        borderTopColor: colors.black,
        borderLeftColor: colors.black,
        flex: 1,
        overflow: 'hidden',
    },
    content: {
        flex: 1,
        position: 'relative',
        overflowX: 'hidden',
        backgroundColor: Colors.white,
    },
    bottomBar: {
        flexShrink: 1,
        width: '100%',
        height: 20,
    },
    bottomSpacer: {
        width: 16,
        marginLeft: 2,
    },
    insetBorder: {
        border: `1px solid ${Colors.white}`,
        borderTopColor: colors.darkGray,
        borderLeftColor: colors.darkGray,
        padding: 2,
    },
    bottomResizeContainer: {
        flex: 2 / 7,
        justifyContent: 'flex-end',
        padding: 0,
        marginLeft: 2,
    },
    windowTopButtons: {
        alignItems: 'center',
    },
    windowHeader: {
        flex: 1,
    },
    windowBarIcon: {
        paddingLeft: 4,
        paddingRight: 4,
    },
};

export default Window;
