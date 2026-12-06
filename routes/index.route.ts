import express from 'express';
import authRouter from './auth.route.js';
import { checkHealth } from '../config/data-source.js';

const router = express.Router();

router.use('/auth', authRouter);

/**
 * @openapi
 * /health:
 *   get:
 *     summary: Check API and database health
 *     tags:
 *       - Health
 *     responses:
 *       200:
 *         description: API and database are healthy
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/HealthResponse'
 *       500:
 *         description: Database connection failed
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.get("/health", async (req, res) => {
    await checkHealth();
    return res.json({ message: "Ticket System API is running", time: new Date().toISOString() });
});

export default router;