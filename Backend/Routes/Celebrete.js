const express = require('express');
const AdminMiddleware = require('../Middlewares/Admin.middleware');
const CelebSchema = require('../Models/Celebrete.model');

const CelebRouter = express.Router()


CelebRouter.get('/all', async (req, res) => {
     try {
          let allproducts = await CelebSchema.find({})
          res.status(200).send({ "msg": "All Celebrate Images", data: allproducts })
     } catch (error) {
          res.status(500).send({ "msg": error.message })
     }

})

CelebRouter.post('/add', AdminMiddleware, async (req, res) => {

     try {
          let newproduct = new CelebSchema(req.body)
          await newproduct.save()
          res.status(200).send({ "msg": "Celebrate Image Added", data: newproduct })
     } catch (error) {
          res.status(500).send({ "msg": error.message })
     }



})


CelebRouter.delete('/delete/:id', AdminMiddleware, async (req, res) => {

     let id = req.params.id
     try {
          let delproduct = await CelebSchema.findByIdAndDelete({ _id: id })
          res.status(200).send({ "msg": "Celebrate Image Deleted", data: delproduct })
     } catch (error) {
          res.status(500).send({ "msg": error.message })
     }


})


module.exports = CelebRouter;