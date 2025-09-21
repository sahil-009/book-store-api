const express = require('express');
const app = express();


//middleware
app.use(express.json());


const books= [
    {
        id :"1",
        title :"book1"

    },
    {
        id :"2",
        title :"book2"

    },
    {
        id :"3",
        title :"book3"

    },
]

//landing route

app.get("/",(req,res)=>{
    res.json({
        message :"get all books !"
    })
})

//get all books --search

app.get("/get",(req,res)=>{
    res.json(books)
})


//get all books by :id
app.get("/get/:id",(req,res)=>{
    const book =books.find(item=> item.id === req.params.id)
    if(book){
        res.status(200).json(book)
    }
    else{
        res.status(404).json({
            message :"book id not found !"
        })
    }
})

//adding a new book

app.post("/add",(req,res)=>{
    const newbook ={
        id :books.length +1,
        title:`book ${books.length +1}`

    }
    books.push(newbook)
    res.status(200).json({
        data:"newbook",
        message:"new book added"
    })
})

const port =3000
app.listen(port ,()=>{
    console.log(`app is running on port ${port}`)   
})