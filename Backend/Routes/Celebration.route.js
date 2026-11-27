const express = require('express');
const AdminMiddleware = require('../Middlewares/Admin.middleware');
const Celebrationm = require('../Models/Celebration.model');

const CelebraionRouter = express.Router()


CelebraionRouter.get('/all', async (req, res) => {
     try {
          let allproducts = await Celebrationm.find({})
          res.status(200).send({ "msg": "All Celebration Images", data: allproducts })
     } catch (error) {
          res.status(500).send({ "msg": error.message })
     }

})

CelebraionRouter.post('/add', AdminMiddleware, async (req, res) => {

     try {
          let newproduct = new Celebrationm(req.body)
          await newproduct.save()
          res.status(200).send({ "msg": "Celebration Image Added", data: newproduct })
     } catch (error) {
          res.status(500).send({ "msg": error.message })
     }



})


CelebraionRouter.delete('/delete/:id', AdminMiddleware, async (req, res) => {

     let id = req.params.id
     try {
          let delproduct = await Celebrationm.findByIdAndDelete({ _id: id })
          res.status(200).send({ "msg": "Celebration Image Deleted", data: delproduct })
     } catch (error) {
          res.status(500).send({ "msg": error.message })
     }


})


module.exports = CelebraionRouter;