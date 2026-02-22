import React, { useEffect, useState } from 'react';
import { useLoaderData } from 'react-router';
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import { getFromLocalStorage } from '../../utitlities/addToDB';
import Book from '../Books/Book';
const ReadList = () => {
    const data = useLoaderData();

    const [sort , setSort] = useState([])
    const [readList, setReadList] = useState([])
    useEffect(() => {
        const localStorageData = getFromLocalStorage();
        const convertedData = localStorageData.map(d => parseInt(d))
        // console.log(convertedData)
        const filteredDataFromAllData = data.filter(filtered => convertedData.includes(filtered.bookId))
        setReadList(filteredDataFromAllData)
    }, [data])

    const handleSort = (type)=>{
        setSort(type)
        if(type === "pages"){
            const sortedByPages = [...readList].sort((a,b) => a.totalPages-b.totalPages)
            setReadList(sortedByPages)
            console.log(sortedByPages)
        }
        if(type === "ratings"){
            const sortedByRatings = [...readList].sort((a,b) => a.rating - b.rating)
            setReadList(sortedByRatings)
        }
    }

    return (
        <div className='max-w-6xl mx-auto  '>
            <div className="dropdown">
                <div tabIndex={0} role="button" className="btn m-1">Sort By: {sort}</div>
                <ul tabIndex={0} className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
                    <li onClick={()=> handleSort("pages")}><a>Item 1</a></li>
                    <li onClick={()=> handleSort("ratings")}><a>Item 2</a></li>
                </ul>
            </div>
            <Tabs>
                <TabList>
                    <Tab>Read Book List</Tab>
                    <Tab>My Wish List</Tab>
                </TabList>

                <TabPanel>
                    <h2>Book I read</h2>

                    <div className='grid grid-cols-3'>
                        {
                        readList.map(list => <Book key={list.bookId} singleBook={list}></Book>)
                    }
                    </div>
                </TabPanel>
                <TabPanel>
                    <h2>My Wish List</h2>
                </TabPanel>
            </Tabs>
        </div>
    );
};

export default ReadList;