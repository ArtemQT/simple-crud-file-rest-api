import path from "path";
import {fileURLToPath} from "url";

import {FileHelper} from "../helpers/fileHelper.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export class UsersModel {

	static filePath = path.join(__dirname, '..', 'users.json');

	static async getAllUsers() {
		try {
			const usersString = await FileHelper.readFromFile(this.filePath);
			return JSON.parse(usersString);
		} catch (err) {
			throw err;
		}
	}
}