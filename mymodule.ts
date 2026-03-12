// import fs from 'fs';
const fs = require('fs');

const filesToArray = (path: string | undefined, extMatch: string, cb: (err: ErrnoException | null, arr?: string[]) => void) => {
    if (!path) return null;
    const fileString = fs.readdir(path, (error, data) => {
        if (error) {
            cb(error);
            return;
        }
        let matchedExtArr = [];
        for (let index = 0; index < data.length; index++) {
            if (data[index].includes("." + extMatch)) {
                matchedExtArr.push(data[index]);
            }
        }

        cb(null, matchedExtArr);
        // console.log(matchedExtArr);
    });

}

module.exports = filesToArray
// export { filesToArray };