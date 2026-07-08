let express=require('express')
let app=express()

app.use(express.json())

let notes=[]

app.post('/notes',(req,res)=>{
    notes.push(req.body)
    console.log(req.body)
    res.status(201).json({
        message:"note created success"
    })
})

app.get('/notes',(req,res)=>{
    res.status(200).json({
        notes:notes
    })
})

app.patch('/notes/:idx',(req,res)=>{
    let id=req.params.idx
    notes[id].desc=req.body.desc
    console.log(notes)
    res.status(200).json({
        title:"note updated succesully"
    })
})

app.delete('/notes/:idx',(req,res)=>{
    let id=req.params.idx
    delete notes[id]
    res.status(204).json({
        message:"deleted successfully"
    })
})

module.exports=app