import {UsersModel} from "../models/usersModel.js";


export default class UsersController {

	static async getAllUsers (req, res) {
		const users = await UsersModel.getAllUsers();
		res
			.setHeader('Content-type', 'application/json')
			.status(200)
			.json(users);
	}

}