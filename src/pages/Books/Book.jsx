import { useEffect, useState } from "react";






const Book = () => {

    //useState
const [book,setBook] =useState([])
   
  //  uuseEffect  booksData.json
useEffect(()=>{
    fetch("/booksData.json")
    .then(res=>res.json())
    .then(data=>setBook(data))
},[])
 console.log(book);
  return (
    <div>
        {/* map */}
   {
    book.map((books)=>(
      <h2>{books.bookId}</h2>
    ))
   }


    </div>
  );
};

export default Book;
