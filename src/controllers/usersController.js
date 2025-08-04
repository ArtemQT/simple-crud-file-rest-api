import {UsersModel as usersModel, UsersModel} from "../models/usersModel.js";
import {v4 as uuidv4} from "uuid";

export default class UsersController {

	static async getAllUsers(req, res) {
		const users = await UsersModel.getAllUsers();
		res
			.status(200)
			.json(users);
	}

	static async getUser(req, res) {
		try {
			const {id} = req.params;
			const user = await UsersModel.getUserById(id);

			if (!user) {
				res.status(404).json({message: 'No user with this id'});
			}
			return res.status(200).json(user);
		} catch (err) {
			res.status(500).json(err);
		}

	}

	static async createUser(req, res) {
		try {
			const { userName, userEmail } = req.body;

			const user = {
				id: uuidv4(),
				userName,
				userEmail
			}

			await usersModel.createUser(user);

			res
				.status(201)
				.json({message: `Successfully created user with user name ${userName}`});
 		} catch (err) {
			res.status(500).json(err);
		}
	}

	static async deleteUser(req, res) {
		try {
			const {id} = req.params;

			const candidate = await UsersModel.getUserById(id);
			if (!candidate) {
				res.status(404).json({message: 'No user with this id'});
			}

			await usersModel.deleteUser(id);
			res.status(200).json({message: `Successfully deleted user with id ${id}`});
		} catch (err) {
			res.status(500).json(err);
		}
	}

	static async changeUser(req, res) {
		try {
			const {id} = req.params;

			const candidate = await UsersModel.getUserById(id);
			if (!candidate) {
				res.status(404).json({message: 'No user with this id'});
			}

			const { userName, userEmail } = req.body;

			const user = {
				id: candidate.id,
				userName: userName || candidate.userName,
				userEmail: userEmail || candidate.userEmail,
			}

			await UsersModel.changeUser(user, id);

			res.status(200).json({message: `Successfully changed user with id ${id}`});
		} catch (err) {
			res.status(500).json(err);
		}
	}
}