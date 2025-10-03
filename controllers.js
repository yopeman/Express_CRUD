import CrudController from "./crud.js";
import { SqlUsers, MongoUsers } from "./models.js";
import { Router } from 'express';

// SQL User CRUD
const sqlRouter = Router();
const sqlCrud = new CrudController(SqlUsers);

sqlRouter.post('/', async (req, res) => {
    const result = await sqlCrud.create(req.body);
    res.json(result);
});

sqlRouter.get('/', async (req, res) => {
    const result = await sqlCrud.readAll();
    res.json(result);
});

sqlRouter.get('/:id', async (req, res) => {
    const result = await sqlCrud.readOne(req.params.id);
    res.json(result);
});

sqlRouter.put('/:id', async (req, res) => {
    const result = await sqlCrud.update(req.params.id, req.body);
    res.json(result);
});

sqlRouter.delete('/:id', async (req, res) => {
    const result = await sqlCrud.delete(req.params.id);
    res.json(result);
});

// MongoDB User CRUD
const mongoRouter = Router();
const mongoCrud = new CrudController(MongoUsers);

mongoRouter.post('/', async (req, res) => {
    const result = await mongoCrud.create(req.body);
    res.json(result);
});

mongoRouter.get('/', async (req, res) => {
    const result = await mongoCrud.readAll();
    res.json(result);
});

mongoRouter.get('/:id', async (req, res) => {
    const result = await mongoCrud.readOne(req.params.id);
    res.json(result);
});

mongoRouter.put('/:id', async (req, res) => {
    const result = await mongoCrud.update(req.params.id, req.body);
    res.json(result);
});

mongoRouter.delete('/:id', async (req, res) => {
    const result = await mongoCrud.delete(req.params.id);
    res.json(result);
});

export {
    sqlRouter,
    mongoRouter
}