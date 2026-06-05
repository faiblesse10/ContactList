const Contact = require("../Models/Contact")

exports.AddContact =async(req, res)=>{
    try {


       const found = await Contact.findOne({email : req.body.email})

       if(found){
        return res.status(400).send('Email already exists')
       }

        const nouveau = new Contact(req.body)

        await nouveau.save()

        res.status(200).send({msg : "Contact added", nouveau})
    } catch (error) {
       res.status(500).send('Could not add contact') 
    }
}

exports.GetAllContacts=async(req, res)=>{
    try {
        const contacts = await Contact.find()

        res.status(200).send({msg :'List des contacts', contacts})
    } catch (error) {
        res.status(500).send('Could not get contacts')
    }
}

exports.GetOneContact= async (req, res)=>{
    try {
        const {id} = req.params

        const contact = await Contact.findById(id)

        res.status(200).send({msg : "Contact details", contact})
    } catch (error) {
        res.status(500).send('Could not get contact')
    }
}

exports.DeleteContact= async(req, res)=>{
    try {
        const {id} = req.params

        await Contact.findByIdAndDelete(id)

        res.status(200).send('Contact deleted')
    } catch (error) {
        res.status(500).send('Could not delete contact')
    }
}

exports.UpdateContact = async(req, res)=>{
    try {
        const {id} = req.params

        await Contact.findByIdAndUpdate(id, {$set : req.body})

        res.status(200).send('Contact updated')
    } catch (error) {
        res.status(500).send('Could not update contact')
    }
}