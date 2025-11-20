const mongoose = require('mongoose');

const TaskSchema = new mongoose.Schema (
    {
        Item:{
            type: String,
            required: true,
        },
        Name:{
            type: String,
            required: true,
        },
         Quantity:{
            type: Number,
            required: true,
        },
        Price:{
            type: Number,
            required: true,
        },

    },
    {timestamps: true}
);
module.exports = mongoose.model("Task", TaskSchema);