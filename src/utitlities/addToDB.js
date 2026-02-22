const getFromLocalStorage = () => {

    const storedBookStr = localStorage.getItem("readList");
    console.log(storedBookStr)
    if(storedBookStr){
        const storedBookWithoutStrData = JSON.parse(storedBookStr);
        return storedBookWithoutStrData;
    }
    else{
        return [];
    }
}

const addToStoredDB = (id) => {
    const localStorageWithoutStrData = getFromLocalStorage();
    // console.log(localStorageWithoutStrData)

    if (localStorageWithoutStrData.includes(id)) {
        alert('this item already exists')
    }
    else {
        localStorageWithoutStrData.push(id)
        const localStorageStrData = JSON.stringify(localStorageWithoutStrData);
        localStorage.setItem("readList", localStorageStrData)
    }
}

export { addToStoredDB , getFromLocalStorage}