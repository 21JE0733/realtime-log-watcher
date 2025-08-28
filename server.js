const express=require('express');
const http=require('http');
const WebSocket=require('ws');
const fs=require('fs');
const path=require('path');

const app=express();
const server=http.createServer(app);
const wss =new WebSocket.Server({server});
const logfilepath=path.join(__dirname,'logfile.log');

app.use(express.static(__dirname +'/public'));

let lastread=(fs.existsSync(logfilepath))?(fs.statSync(logfilepath)).size:0;
function lastnlines(filepath,n){
    const fd=fs.openSync(filepath);
    // const stat=lastread;
    const chunk =500;
    let position=lastread;
    let lines=[];
    let str='';
    let buffer=Buffer.alloc(chunk);

    while(position>0 && lines.length<=n){
        const opt=Math.min(position,chunk);
        position-=opt;
        fs.readSync(fd,buffer,0,opt,position);
        str= buffer.slice(0,opt)+str;
        lines=str.split('\n');
    }
    if(lines[lines.length-1]==='')lines.pop();
    fs.closeSync(fd);
    return lines.slice(-n).join('\n');

}



let debounceTimer;
fs.watch(logfilepath, (eventType)=>{
    if(eventType ==='change'){
        const cur=fs.statSync(logfilepath).size;
        if(cur>lastread){
            clearTimeout(debounceTimer);
            debounceTimer=setTimeout(() => {
                
                const readstream=fs.createReadStream(logfilepath,{start:lastread,end:cur});
                let str='';
                readstream.setEncoding('utf8');
                readstream.on('data',(chunk)=>{str+=chunk;});
                readstream.on('end',()=>{
                    broadcast(str);
                    lastread=cur;
                });
            }, 300);
        }
    }
});
function broadcast(data){
    wss.clients.forEach(client=>{
        if(client.readyState==WebSocket.OPEN){
            client.send(data);
        }
    });
};

wss.on('connection',(ws)=>{
    // ws.send('hey from server');
    if(fs.existsSync(logfilepath)){
        const temp=lastnlines(logfilepath,10);
        ws.send(temp);
    }
    else {
        ws.send('path does not exist');
    }

    ws.on('message',(message)=>{console.log(`you got this from client ${message}`);});
});

server.listen(3000);
