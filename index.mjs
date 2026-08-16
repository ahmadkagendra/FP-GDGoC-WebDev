import process from 'node:process'
import path from 'node:path'



import express from 'express';

const app = express();
const PORT = 3000;
const relativePath = process.cwd()
const srcPath = path.resolve(process.cwd(), "src");

const optionStatic = {
  dotfiles : "ignore",
  extensions : ["html" , "ejs" , "js" , "mjs" , "css"],
}

app.set('view engine' , 'ejs');
app.set('views' , `${relativePath}/src/pages`);

app.use(express.static(srcPath , optionStatic));

app.get('/', (req, res) => {
  res.render('home.ejs');
});


const server = app.listen(PORT , (error) => {
  if (error) {
    throw error; // e.g. EADDRINUSE
  }
  console.log(`Listening on ${PORT} link : http://localhost:${PORT}/`);
});