const mongoose = require('mongoose')


const CelebrationSchema = mongoose.Schema({

     images: { type: String, required: true },
     // category: { type: String, required: true },

})

const Celebrationm = mongoose.model("celebration", CelebrationSchema)

module.exports = Celebrationm;