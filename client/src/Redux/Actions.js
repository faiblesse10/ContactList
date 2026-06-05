import { GETALLCONTACTS, GETONECONTACT } from "./ActionsTypes"
import axios from "axios"

export const getAllContact=()=>async(dispatch)=>{
    try {
       const res = await axios.get('/Contact/GetAllContacts')

       dispatch(
        {
            type : GETALLCONTACTS, 
            payload : res.data.contacts
        }
       )
    } catch (error) {
        console.log(error)
    }
}

export const addContact=(newContact, navigate)=>async(dispatch)=>{
    try {
        await axios.post('/Contact/AddContact',newContact)

        dispatch(getAllContact())

        navigate('/ListContacts')


    } catch (error) {
        console.log(error)
    }
}

export const getOneContact=(id)=>async(dispatch)=>{
    try {
       const res = await axios.get(`/Contact/GetOneContact/${id}`)
    
       dispatch(
        {
            type : GETONECONTACT,
            payload : res.data.contact
        }
       )
    } catch (error) {
        console.log(error)
    }
}

export const updateContact=(id, upContact, navigate)=>async(dispatch)=>{
    try {
        await axios.put(`/Contact/UpdateContact/${id}`, upContact )
  
        dispatch(getAllContact())

        navigate('/ListContacts')
  
    } catch (error) {
        console.log(error)
    }
}

export const deleteContact=(id)=>async(dispatch)=>{
    try {
        await axios.delete(`/Contact/DeleteContact/${id}`)

        dispatch(getAllContact())
    } catch (error) {
        console.log(error)
    }
}