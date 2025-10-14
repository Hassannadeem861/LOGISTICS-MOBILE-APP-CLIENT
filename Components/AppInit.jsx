import { useState, useEffect } from "react"
import { useDispatch } from "react-redux"
import { fetchWereHouses } from "../Redex/WereHouseSlice.js"


const AppInit = () => {

    
    const dispatch = useDispatch()

    useEffect(() => {
        dispatch(fetchWereHouses()) 
    }, [])


    return (
        <></>
    )
}

export default AppInit