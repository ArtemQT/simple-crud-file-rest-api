import {UsersModel} from "../models/usersModel.js";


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
}