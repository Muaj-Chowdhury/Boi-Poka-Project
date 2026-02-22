import React, { Suspense, useEffect, useState } from 'react';
import Book from './Book';

const Books = ({ booksData }) => {
    // const [allBooks , setAllBooks] = useState([])
    // useEffect(()=>{
    //     fetch("/booksData.json")
    //     .then(res => res.json())
    //     .then(data => setAllBooks(data))
    // },[])

    //Second Method
    // const fetchPromise = fetch("/booksData.json").then(res => res.json())
    return (
        <div >
            <h3 className='font-bold text-3xl text-center mb-10'>Books</h3>
            <Suspense fallback={<span>Loading...</span>}>
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-20'>
                    {
                        booksData.map((singleBook) => <Book key={singleBook.bookId} singleBook={singleBook}></Book>)
                    }
                </div>
            </Suspense>
        </div>
    );
};

export default Books;