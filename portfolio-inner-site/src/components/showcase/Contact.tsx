
import React, { useEffect, useState } from 'react';
import colors from '../../constants/colors';
import ghIcon from '../../assets/pictures/contact-gh.png';
import inIcon from '../../assets/pictures/contact-in.png';
import ResumeDownload from './ResumeDownload';

export interface ContactProps {}

const validateEmail = (email: string) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email.trim());
};

interface SocialBoxProps {
    icon: string;
    link: string;
    label: string;
}

const SocialBox: React.FC<SocialBoxProps> = ({ link, icon, label }) => (
    <a
        rel="noopener noreferrer"
        target="_blank"
        href={link}
        aria-label={label}
    >
        <div className="big-button-container" style={styles.social}>
            <img src={icon} alt={label} style={styles.socialImage} />
        </div>
    </a>
);

const WEB3FORMS_ACCESS_KEY = '4149f7a0-78b0-4e87-bb03-eb543f6f2982';

const Contact: React.FC<ContactProps> = () => {
    const [company, setCompany] = useState('');
    const [email, setEmail] = useState('');
    const [name, setName] = useState('');
    const [message, setMessage] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [formMessage, setFormMessage] = useState('');
    const [formMessageColor, setFormMessageColor] = useState('');

    const isFormValid =
        name.trim().length > 0 &&
        validateEmail(email) &&
        message.trim().length > 0;

    useEffect(() => {
        if (!formMessage) return;

        const timeout = window.setTimeout(() => {
            setFormMessage('');
            setFormMessageColor('');
        }, 5000);

        return () => window.clearTimeout(timeout);
    }, [formMessage]);

    const submitForm = async (
        event: React.FormEvent<HTMLFormElement>
    ) => {
        event.preventDefault();

        if (!isFormValid || isLoading) return;

        setIsLoading(true);
        setFormMessage('');

        try {
            const response = await fetch(
                'https://api.web3forms.com/submit',
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        Accept: 'application/json',
                    },
                    body: JSON.stringify({
                        access_key: WEB3FORMS_ACCESS_KEY,
                        subject: `Portfolio Contact from ${name.trim()}`,
                        from_name: name.trim(),
                        company: company.trim(),
                        email: email.trim(),
                        message: message.trim(),
                    }),
                }
            );

            const data = await response.json();

            if (!response.ok || !data.success) {
                throw new Error(
                    data.message || 'Unable to send your message.'
                );
            }

            setFormMessage(
                `Message successfully sent. Thank you, ${name.trim()}!`
            );
            setFormMessageColor(colors.blue);

            setCompany('');
            setEmail('');
            setName('');
            setMessage('');
        } catch (error) {
            setFormMessage(
                error instanceof Error
                    ? error.message
                    : 'There was an error sending your message. Please try again.'
            );
            setFormMessageColor(colors.red);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="site-page-content">
            <div style={styles.header}>
                <h1>Contact</h1>

                <div style={styles.socials}>
                    <SocialBox
                        icon={ghIcon}
                        link="https://github.com/WHITE-bot-bit"
                        label="GitHub"
                    />

                    <SocialBox
                        icon={inIcon}
                        link="https://www.linkedin.com/in/moreshwar-gaidhane/"
                        label="LinkedIn"
                    />
                </div>
            </div>

            <div className="text-block">
                <p>
                    I am actively seeking Software Engineering,
                    Full-Stack Development, and Data Analytics
                    opportunities. Feel free to reach out via email,
                    phone, or the form below. I would be glad to connect.
                </p>

                <br />

                <p>
                    <b>Email: </b>
                    <a href="mailto:moreshwargaidhane18@gmail.com">
                        moreshwargaidhane18@gmail.com
                    </a>
                </p>

                <p>
                    <b>Phone: </b>
                    <a href="tel:+918605677891">
                        +91 8605677891
                    </a>
                </p>

                <form style={styles.form} onSubmit={submitForm}>
                    <label htmlFor="contact-name">
                        <b>Your name: <span style={styles.star}>*</span></b>
                    </label>

                    <input
                        id="contact-name"
                        style={styles.formItem}
                        type="text"
                        name="name"
                        placeholder="Name"
                        autoComplete="name"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />

                    <label htmlFor="contact-email">
                        <b>Email: <span style={styles.star}>*</span></b>
                    </label>

                    <input
                        id="contact-email"
                        style={styles.formItem}
                        type="email"
                        name="email"
                        placeholder="Email"
                        autoComplete="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />

                    <label htmlFor="contact-company">
                        <b>Company (optional):</b>
                    </label>

                    <input
                        id="contact-company"
                        style={styles.formItem}
                        type="text"
                        name="company"
                        placeholder="Company"
                        autoComplete="organization"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                    />

                    <label htmlFor="contact-message">
                        <b>Message: <span style={styles.star}>*</span></b>
                    </label>

                    <textarea
                        id="contact-message"
                        name="message"
                        placeholder="Tell me about your opportunity or enquiry..."
                        style={styles.formItem}
                        rows={5}
                        required
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                    />

                    <div style={styles.buttons}>
                        <button
                            className="site-button"
                            style={styles.button}
                            type="submit"
                            disabled={!isFormValid || isLoading}
                        >
                            {isLoading ? 'Sending...' : 'Send Message'}
                        </button>

                        <div style={styles.formInfo}>
                            <p
                                role="status"
                                aria-live="polite"
                                style={{ color: formMessageColor }}
                            >
                                <b>
                                    <sub>
                                        {formMessage ||
                                            'All messages are forwarded to my email.'}
                                    </sub>
                                </b>
                            </p>

                            <p>
                                <sub>
                                    <span style={styles.star}>*</span> =
                                    required
                                </sub>
                            </p>
                        </div>
                    </div>
                </form>
            </div>

            <ResumeDownload altText="Need a copy of my Resume?" />
        </div>
    );
};

const styles: StyleSheetCSS = {
    form: {
        flexDirection: 'column',
        marginTop: 32,
    },
    formItem: {
        marginTop: 6,
        marginBottom: 18,
    },
    socialImage: {
        width: 36,
        height: 36,
    },
    buttons: {
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: 12,
    },
    formInfo: {
        textAlign: 'right',
        flexDirection: 'column',
        alignItems: 'flex-end',
        paddingLeft: 12,
    },
    star: {
        paddingRight: 4,
        color: 'red',
    },
    button: {
        minWidth: 184,
        height: 36,
    },
    header: {
        alignItems: 'flex-end',
        justifyContent: 'space-between',
    },
    socials: {
        marginBottom: 16,
        justifyContent: 'flex-end',
    },
    social: {
        width: 48,
        height: 48,
        justifyContent: 'center',
        alignItems: 'center',
        marginLeft: 8,
    },
};

export default Contact;
