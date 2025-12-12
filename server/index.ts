import express, { Request, Response } from 'express';
import path from 'path';
import { IncomingMessage, ServerResponse } from 'http';
import handler from '../api/index';

const app = express();
const PORT = process.env.PORT || 3000;
const PUBLIC_DIR = path.join(__dirname, '../../public');

// Serve static files (frontend)
app.use(express.static(PUBLIC_DIR));

// Health check
app.get('/health', (_req: Request, res: Response) => {
    res.status(200).json({ status: 'ok' });
});

// Route all other requests to serverless handler
app.all('*', async (req: Request, res: Response) => {
    try {
        await handler(
            req as unknown as IncomingMessage,
            res as unknown as ServerResponse
        );
    } catch (error) {
        console.error('Handler error:', error);
        if (!res.headersSent) {
            res.status(500).send('Internal Server Error');
        }
    }
});

app.listen(PORT, () => {
    console.log(`🚀 Server running at http://localhost:${PORT}`);
});
