const mongoose = require('mongoose')


const CelebreteSchema = mongoose.Schema({

     images: { type: String, required: true },
     category: { type: String, required: true },

})

const CelebSchema = mongoose.model("celebrete", CelebreteSchema)

module.exports = CelebSchema;