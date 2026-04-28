import fs from 'fs';
import os from 'os';
import path from 'path';

const downloadsPath = path.join(os.homedir(), 'Downloads');
const documentsPath = path.join(os.homedir(), 'Documents');
const picturesPath = path.join(os.homedir(), 'Pictures');
const videosPath = path.join(os.homedir(), 'Videos');
const musicsPath = path.join(os.homedir(), 'Music');
const othersPath = path.join(os.homedir(), 'Others')

fs.readdir(downloadsPath, (err, files) => {
    if (err)
        console.log(err);
    else {
        files.forEach(file => { 
            const extension = path.extname(file);
            moveFile(file, extension);

        })
    }
})

function moveFile(file, extension) {
    const sourcePath = path.join(downloadsPath, file);
    fs.stat(sourcePath, (err, stats) => {
       if(stats.isDirectory()){
        return;
       }
       else{
    let type;
    let carpet;
    switch (extension) {
        case '.pdf':
        case '.docx':
        case '.xlsx':
            type = documentsPath;
            carpet = 'Documents';
            break;
        case '.png':
        case '.jpg':
            type = picturesPath;
            carpet = 'Pictures';
            break;
        case '.mp4':
        case '.mov':
            type = videosPath;
            carpet = 'Videos';
            break;
        case '.mp3':
            type = musicsPath;
            carpet = 'Musics'
            break;
        default:
            type = othersPath;
            carpet = 'Others';
            break;
    }
    const destination = type;
    const destinationPath = path.join(type, file);
    if(fs.existsSync(type)){
            fs.rename(sourcePath, destinationPath, (err) => {
        if (err){
            console.log(err);
        }
        else{
            console.log('File moved');
        }
    })
    }
    else{
        fs.mkdir(path.join(os.homedir(), carpet), (err) => {
            if(err){
                console.log(err);
            }
            else{
                fs.rename(sourcePath, destinationPath, (err) => {
                    if (err){
                        console.log(err);
                    }
                    else{
                        console.log('Folder created and file moved');
                    }
                })
            }
        });
    }
       }
    })
    
}
