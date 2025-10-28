import express,{Request,Response} from 'express';

const app = express();
const PORT:number = 3000;

app.use(express.urlencoded({ extended: false}));

app.use(express.json());

app.set("view engine", "ejs");
app.set("views", "./src/views");

app.use(express.static('public'));

app.get('/', async (req:Request, res:Response) => {
    console.log(req);
    return res.status(200).json("ok")
})

app.listen(PORT, () => {
    console.log("ESCUTANDO NA PORTA 3000");
});