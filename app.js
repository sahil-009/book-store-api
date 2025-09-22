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

// default route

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

//update a book
app.put("/update/:id",(req,res)=>{
    const updatedbooks = books.find(booksitem=> booksitem.id === req.params.id)
    if (updatedbooks) {
            updatedbooks.title = req.body.title || updatedbooks.title
            res.status(200).json({
                message: `book id ${req.params.id} updated successfully!`,
                data: updatedbooks
            })
    } else {
        res.status(404).json({
            message: "book id  not found!"
        })

    }
});

//delete a book
app.delete("/delete/:id",(req,res)=>{
    const indexofcurrentbook=books.findIndex(item=> item.id === req.params.id)
    if (indexofcurrentbook !== -1) {

        const deletedbook =books.splice(indexofcurrentbook,1)
        res.status(200).json({
            message: "book deleted successfully",
            data: deletedbook
        })
    } else {
        res.status(404).json({
            message: "book id  not found!"
        })
    }
})
const port =3000
app.listen(port ,()=>{
    console.log(`app is running on port ${port}`) 
})