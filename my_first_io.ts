import fs from 'fs';

const fileToString = (path : string | undefined ) => {
    if ( !path ) return null;
    const fileBuffer = fs.readFileSync(path);
    const fileString = fileBuffer.toString();
    const newLineDelimit = fileString.split("\n");
    const newLineCount = newLineDelimit.length - 1;
    console.log(newLineCount);
}

fileToString(process.argv[2]);