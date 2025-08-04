import express   from "express";
import UsersController from "../controllers/usersController.js";

export const usersRouter = express.Router();

usersRouter.get('/', UsersController.getAllUsers)
usersRouter.get('/:id', UsersController.getUser);
usersRouter.post('/', UsersController.createUser);
usersRouter.delete('/:id', UsersController.deleteUser);
usersRouter.put('/:id', UsersController.changeUser);



