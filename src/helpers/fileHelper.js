import fs from 'fs/promises';
import path from 'path';

export class FileHelper {

	static async readFromFile(filePath) {
		const users = await fs.readFile(filePath, 'utf8');
		return JSON.parse(users);
	}

	static async writeToFile(filePath, data) {
		return await fs.writeFile(filePath, JSON.stringify(data));
	}
}