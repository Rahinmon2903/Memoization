import React, { useCallback, useMemo, useState } from 'react';

const UseMemo = () => {

    const[data,setData]=useState([
        "Mens",
        "Womens",
        "child",
        "electronic",
        "fashion"
    ])
    const[search,setSearch]=useState("")

    const filteredItems = useMemo(()=>{
        console.log("filtered");
        return data.filter((item)=>item.toLowerCase().includes(search.toLowerCase()))
        

    },[data,search])


    const handle=useCallback((e)=>{
        setSearch(e.target.value)

    },[])
    return (
        <div>
            <input 
            type="text"
            placeholder='Enter category'
            name="search"
            value={search}
            onChange={handle}
             />
             <ul>
                {filteredItems.map((ele)=>{
                    return(
                        <div>
                            <li>{ele}</li>
                        </div>
                    )
                })}

             </ul>
            
        </div>
    );
};

export default UseMemo;