import path from "path";
import {fileURLToPath} from "url";

import {FileHelper} from "../helpers/fileHelper.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export class UsersModel {

	static filePath = path.join(__dirname, '..', 'users.json');

	static async getAllUsers() {
		try {
			return await FileHelper.readFromFile(this.filePath);
		} catch (err) {
			throw err;
		}
	}

	static async getUserById(id) {
		try {
			const users = await FileHelper.readFromFile(this.filePath);
			return users.find(user => user.id === id);
		} catch (err) {
			throw err;
		}
	}

	static async createUser(user) {
		try {
			const users = await FileHelper.readFromFile(this.filePath);
			users.push(user);
			await FileHelper.writeToFile(this.filePath, users);
		} catch (err) {
			throw err;
		}
	}

	static async deleteUser(id) {
		try {
			const users = await FileHelper.readFromFile(this.filePath);
			const newUsersList = users.filter(user => user.id !== id);
			await FileHelper.writeToFile(this.filePath, newUsersList);
		} catch (err) {
			throw err;
		}
	}

	static async changeUser(user, id) {
		try {
			const users = await FileHelper.readFromFile(this.filePath);
			const index = users.findIndex(user => user.id === id);
			users[index] = user;
			await FileHelper.writeToFile(this.filePath, users);
		} catch (err) {
			throw err;
		}
	}

}