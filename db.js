import fs from "fs/promises"


const bookspath="./database/books.json"
export async function getAllUser() {
    try{
        const data=await fs.readFile(bookspath,"utf-8")
        const books=await JSON.parse(data)
        console.log(books)
        return books    
    }catch(err){
        throw new Error(err)
    }
}
export async function saveData(data){
    try{
        const books=await getAllUser()
        const newBook={id:books.length+1,...data}
        books.push(newBook)
        await fs.writeFile(bookspath,JSON.stringify(books, null, 2))
        return books
        }catch(e){
            throw new Error(e)
        }
}


export async function updataUser(id,data){
    try{
        const books=await getAllUser()
        const bookIndex=books.findIndex((book)=>book.id==id)
        if(bookIndex==-1){
            return {
                message: "book not found"
            }
        }
        const book=books[bookIndex]
        const newBook={...book,...data}
        books.splice(bookIndex,1,newBook)
        await fs.writeFile(bookspath,JSON.stringify(books, null, 2))
        return books
    }catch(e){
        throw new Error(e)
    }
}

