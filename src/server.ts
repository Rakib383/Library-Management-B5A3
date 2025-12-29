
// getting-started.js
import mongoose from "mongoose";
import app from "./app";
import 'dotenv/config';
import type {Server} from 'http';

const port = process.env.PORT || 3000
const database = process.env.DATABASE_URL
let server:Server


async function main() {


    try {

        await mongoose.connect(`${database}`);

        console.log("connected to db");

        server= app.listen(port,() => {

            console.log(`app is listening on port ${port}`);

        })

    }

    catch (error) {
        console.log(error)

    }

}

main()