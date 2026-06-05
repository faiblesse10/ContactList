const express = require('express')
const { AddContact, GetAllContacts, GetOneContact, UpdateContact, DeleteContact } = require('../Controllers/Contact')

const contactRouter = express.Router()


contactRouter.post('/AddContact', AddContact)

contactRouter.get('/GetAllContacts', GetAllContacts)

contactRouter.get('/GetOneContact/:id',GetOneContact)

contactRouter.delete('/DeleteContact/:id', DeleteContact)

contactRouter.put('/UpdateContact/:id', UpdateContact)


module.exports = contactRouter