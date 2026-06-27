import React, { useState, useEffect } from 'react';

const TerminalPortfolio = () => {
    const [bootLine, setBootLine] = useState(0);
    const [spinnerFrame, setSpinnerFrame] = useState(0);

    // The simulated script execution sequence
    const sequence = [
        { text: "visitor@bashscripted:~$ ./init_profile.sh", delay: 800 },
        { text: "[ OK ] Mounting file systems...", delay: 400 },
        { text: "[ OK ] Initializing Next.js & React ecosystems...", delay: 600 },
        { text: "[ OK ] Booting Django backend services...", delay: 500 },
        { text: "[ OK ] Provisioning AWS infrastructure...", delay: 700 },
        { text: "[ OK ] Establishing identity protocol: Muhammed Basheer...", delay: 900 },
        { text: ">> SYSTEM ALERT: Master architecture is currently under construction.", delay: 1200 },
        { text: ">> Compiling source code. Please standby", delay: 0 }
    ];

    const spinnerFrames = ['⠋', '⠙', '⠹', '⠸', '⠼', '⠴', '⠦', '⠧', '⠇', '⠏'];

    // Handle the sequential text rendering
    useEffect(() => {
        if (bootLine < sequence.length - 1) {
            const timer = setTimeout(() => {
                setBootLine(prev => prev + 1);
            }, sequence[bootLine].delay);
            return () => clearTimeout(timer);
        }
    }, [bootLine, sequence]);

    // Handle the infinite spinner on the last line
    useEffect(() => {
        if (bootLine === sequence.length - 1) {
            const spinnerInterval = setInterval(() => {
                setSpinnerFrame(prev => (prev + 1) % spinnerFrames.length);
            }, 100);
            return () => clearInterval(spinnerInterval);
        }
    }, [bootLine, spinnerFrames.length]);

    return (
        <div style={styles.container}>
            <div style={styles.terminal}>
                <div style={styles.header}>
                    <span style={styles.dotRed}></span>
                    <span style={styles.dotYellow}></span>
                    <span style={styles.dotGreen}></span>
                    <span style={styles.title}>bashscripted.com — bash — 80x24</span>
                </div>
                <div style={styles.body}>
                    {sequence.slice(0, bootLine + 1).map((line, index) => (
                        <div key={index} style={styles.line}>
                            {/* Add spinner to the very last line once reached */}
                            {index === sequence.length - 1 && bootLine === sequence.length - 1
                                ? `${line.text} ${spinnerFrames[spinnerFrame]}`
                                : line.text}
                        </div>
                    ))}
                    {/* Blinking cursor effect on active lines before completion */}
                    {bootLine < sequence.length - 1 && (
                        <div style={styles.cursorLine}>
                            <span style={styles.cursor}>█</span>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

const styles = {
    container: {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '100vh',
        backgroundColor: '#0a0a0a',
        padding: '20px',
        fontFamily: 'monospace'
    },
    terminal: {
        width: '100%',
        maxWidth: '800px',
        backgroundColor: '#111111',
        borderRadius: '8px',
        boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
        overflow: 'hidden',
        border: '1px solid #333'
    },
    header: {
        backgroundColor: '#2d2d2d',
        padding: '10px 15px',
        display: 'flex',
        alignItems: 'center',
        borderBottom: '1px solid #111'
    },
    dotRed: { width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#ff5f56', marginRight: '8px' },
    dotYellow: { width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#ffbd2e', marginRight: '8px' },
    dotGreen: { width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#27c93f', marginRight: '15px' },
    title: {
        color: '#999',
        fontSize: '14px',
        flex: 1,
        textAlign: 'center',
        marginRight: '55px' // Offsets the dots to keep text centered
    },
    body: {
        padding: '20px',
        color: '#00ff00',
        fontFamily: '"Fira Code", "Courier New", Courier, monospace',
        fontSize: '16px',
        lineHeight: '1.6',
        minHeight: '300px'
    },
    line: {
        marginBottom: '8px',
        wordBreak: 'break-all'
    },
    cursorLine: {
        marginTop: '4px'
    },
    cursor: {
        animation: 'blink 1s step-end infinite'
    }
};

// Inject cursor animation into the document head
if (typeof document !== 'undefined') {
    const styleSheet = document.createElement("style");
    styleSheet.innerText = `
    @keyframes blink {
      0%, 100% { opacity: 1; }
      50% { opacity: 0; }
    }
  `;
    document.head.appendChild(styleSheet);
}

export default TerminalPortfolio;