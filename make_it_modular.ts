// import { filesToArray } from "./mymodule";
const filesToArray = require('./mymodule.ts');

const logResponse = ( err: ErrnoException | null, filesArray?: string[] ) => {
    if (err) {
        console.log("error: " + err);
        return;
    }
    filesArray && filesArray.forEach(fileName => {
        console.log(fileName);
    });
}

filesToArray(process.argv[2], process.argv[3], logResponse)
