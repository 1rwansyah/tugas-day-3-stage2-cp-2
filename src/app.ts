import express from 'express';
import postroutes from './routes/post-route'; 

const app = express();
const port = 1234;

app.use("/api/v1", postroutes);

app.listen(port, () => {
  console.log("Server is running on port", port);
});
