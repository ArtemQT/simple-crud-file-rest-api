import express from 'express';
import {usersRouter} from "./routes/usersRoute.js";

const PORT = process.env.PORT || 3000;

const app = express();
app.use(express.json());

app.listen(PORT, () => {
	console.log(`Server started at PORT = ${PORT}`);
})

app.use('/api/users', usersRouter);

