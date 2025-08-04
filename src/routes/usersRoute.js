import express   from "express";
import UsersController from "../controllers/usersController.js";

export const usersRouter = express.Router();

usersRouter.get('/', UsersController.getAllUsers)
usersRouter.get('/:id', (req, res) => {});
usersRouter.post('/', (req, res) => {});
usersRouter.delete('/:id', (req, res) => {});
usersRouter.put('/:id', (req, res) => {});



