const http=require("http"),fs=require("fs"),path=require("path");
try{fs.readFileSync(path.join(__dirname,".env"),"utf8").split("\n").forEach(l=>{const m=l.match(/^\s*([A-Z_]+)\s*=\s*(.*)\s*$/);if(m&&!process.env[m[1]])process.env[m[1]]=m[2].replace(/^["']|["']$/g,"")})}catch(e){}
const KEY=process.env.ANTHROPIC_API_KEY,PORT=process.env.PORT||3000;
const PROMPT=`Ini foto/screenshot riwayat trading atau statement broker. Ekstrak setiap transaksi yang sudah closed.
Balas HANYA dengan array JSON tanpa teks lain, tiap item: {"date":"YYYY-MM-DD","pair":"","dir":"buy"|"sell","size":number|null,"entry":number|null,"exit":number|null,"fee":number|null,"pnl":number,"strategy":""}.
pnl adalah profit (+) atau loss (-) bersih transaksi tersebut. Jangan menebak: jika sebuah nilai tidak terlihat, isi null. Jika tidak ada transaksi, balas [].`;
const send=(res,c,o)=>{res.writeHead(c,{"Content-Type":"application/json"});res.end(JSON.stringify(o))};
http.createServer(async(req,res)=>{
  if(req.method==="POST"&&req.url==="/api/extract"){
    try{
      if(!KEY)throw new Error("ANTHROPIC_API_KEY belum diisi di file .env");
      let body="";for await(const c of req){body+=c;if(body.length>15e6)throw new Error("File terlalu besar")}
      const {image}=JSON.parse(body);
      const r=await fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"content-type":"application/json","x-api-key":KEY,"anthropic-version":"2023-06-01"},
        body:JSON.stringify({model:"claude-sonnet-4-6",max_tokens:4000,messages:[{role:"user",content:[{type:"image",source:{type:"base64",media_type:"image/jpeg",data:image}},{type:"text",text:PROMPT}]}]})});
      const d=await r.json();if(!r.ok)throw new Error((d.error&&d.error.message)||"Gagal memanggil API");
      const txt=d.content.map(c=>c.text||"").join("").replace(/```json|```/g,"").trim();
      let t=JSON.parse(txt);if(!Array.isArray(t))t=t.trades||[];
      send(res,200,{trades:t});
    }catch(e){send(res,500,{error:e.message})}
  }else{
    fs.readFile(path.join(__dirname,"index.html"),(e,b)=>{res.writeHead(e?500:200,{"Content-Type":"text/html; charset=utf-8"});res.end(b||"error")});
  }
}).listen(PORT,()=>console.log("Jurnal Trading jalan di http://localhost:"+PORT));
