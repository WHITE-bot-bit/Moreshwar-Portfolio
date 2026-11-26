
const express = require('express');
const path = require('path');
const cors = require('cors');
const bodyParser = require('body-parser');
const nodemailer = require('nodemailer');
const compression = require('compression');

const app = express();
const port = process.env.PORT || 8080;

app.use(cors());
app.use(compression());

app.use(express.static(path.resolve(__dirname, '../public')));
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

app.post('/api/send-email', async (req, res) => {
    const { name, company, email, message } = req.body;

    if (!name || !email || !message) {
        return res.status(400).json({
            message: 'Name, email and message are required.',
        });
    }

    if (!process.env.FOLIO_EMAIL || !process.env.FOLIO_PASSWORD) {
        return res.status(500).json({
            message: 'Email configuration is missing.',
        });
    }

    const transporter = nodemailer.createTransport({
        host: 'smtp.gmail.com',
        port: 587,
        secure: false,
        auth: {
            user: process.env.FOLIO_EMAIL,
            pass: process.env.FOLIO_PASSWORD,
        },
    });

    try {
        await transporter.verify();

        await transporter.sendMail({
            from: `"Moreshwar Gaidhane Portfolio" <${process.env.FOLIO_EMAIL}>`,
            to: process.env.FOLIO_EMAIL,
            replyTo: email,
            subject: `${name} ${company ? `from ${company} ` : ''}submitted a contact form`,
            text: message,
        });

        res.json({ message: 'success' });
    } catch (error) {
        console.error('Email error:', error);
        res.status(500).json({ message: 'Unable to send email.' });
    }
});

app.listen(port, () => {
    console.log(`Server is listening on port ${port}`);
});
