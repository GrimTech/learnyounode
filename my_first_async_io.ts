import fs from 'fs';

const fileToString = (path : string | undefined ) => {
    if ( !path ) return null;
    const fileString = fs.readFile(path, 'utf-8', (error, data) => {
        if (error) {
            console.log('error occured : ' + error)
        }
        const newLineDelimit = data.split("\n");
        const newLineCount = newLineDelimit.length - 1;
        console.log(newLineCount);
    });
    
}

fileToString(process.argv[2]);