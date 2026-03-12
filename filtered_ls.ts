import fs from 'fs';

const fileToString = (path : string | undefined, extMatch : string ) => {
    if ( !path ) return null;
    const fileString = fs.readdir(path, (error, data) => {
        if (error) {
            console.log('error occured : ' + error);
            return;
        }
        let matchedExtArr = [];
        for (let index = 0; index < data.length; index++) {
            if (data[index].includes("."+extMatch)) {
                matchedExtArr.push(data[index]);
                console.log(data[index]);
            } 
        }
        // console.log(matchedExtArr);
    });
    
}

fileToString(process.argv[2], process.argv[3]);