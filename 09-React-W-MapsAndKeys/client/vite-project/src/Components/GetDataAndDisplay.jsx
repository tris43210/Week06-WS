import { useState, useEffect } from "react";

export function GetDataAndDisplay() {
    const [storeAPI, updateApiInfo] = useState(null)
    
    useEffect(function() {
        async function fetchData() {
            const getData = await fetch(`https://dummyjson.com/users`)
            const gotData = await getData.json()
            const data = gotData.users
            updateApiInfo(data)
        }
        fetchData()
    }, [])
    console.log(storeAPI)

    return(
        <div>
            <p>Get Data And Display</p>
        </div>
    )
}
