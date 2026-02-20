import express from 'express';
import cors from 'cors';

const app = express();

const MAX_DELAY = 2000; // in sec

app.use(cors())
app.use(express.text());

app.post('/notify', (req, res) => {
	if ((!req.body || req.body.length > 100)) {
        return res.status(400).json({ 
			error: "Message must be 1-100 characters" 
		});
    }

	const delay = Math.random() * (MAX_DELAY - 100) + 100;
	const okResponse = {
		status: "OK",
		delay: (delay / 1000).toFixed(2),
	}
	setTimeout(() => {
		res.json(okResponse);
		console.log('Processed: ', req.body);
	}, delay);
});


app.listen(8090, () => {
	console.log('Server is listening on port 8090');
});