import express from 'express';
import dotenv from 'dotenv';
dotenv.config();
import { sqlRouter, mongoRouter } from './controllers.js';

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api/sql', sqlRouter);
app.use('/api/mongo', mongoRouter);

const PORT = process.env.PORT || 7000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});