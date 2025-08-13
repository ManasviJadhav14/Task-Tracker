import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import { serve } from 'inngest/express';
import { taskCreate } from './inngest/functions/on-task-create.js';
import inngest from './inngest/client.js';

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use(
    cors({
        origin: 'http://localhost:5173',
        credentials: true
    })
);

// API routes
import userroute from './router/user.route.js';
import taskroute from './router/task.route.js';
import messageroute from './router/message.route.js';

app.use('/api/user', userroute);
app.use('/api/task', taskroute);
app.use('/api/message', messageroute);

// Inngest event function handler
app.use(
    '/api/inngest',
    serve({
        client: inngest,
        functions: [taskCreate]
    })
);

// Global error handler (last middleware)
app.use((err, req, res, next) => {
    console.error('Error:', err);

    const statusCode = err.status || 500;
    const message = err.message || 'Internal Server Error';

    res.status(statusCode).json({
        success: false,
        status: statusCode,
        message,
        // Only include stack in development
        ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
    });
});

export default app;
