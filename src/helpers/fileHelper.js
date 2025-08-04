import fs from 'fs/promises';
import path from 'path';

export class FileHelper {

	static async readFromFile(filePath) {
		return await fs.readFile(filePath, 'utf8');
	}

	static async writeToFile(filePath, data) {
		return await fs.writeFile(filePath, data);
	}
}