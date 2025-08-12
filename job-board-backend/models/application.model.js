const mongoose = require('mongoose');
const applicationSchema = new mongoose.Schema ({
    job : {type : mongoose.Schema.Types.ObjectId, ref : 'Job', required : true},
    candidate : {type : mongoose.Schema.Types.ObjectId, ref : 'User', required : true},
    status : {type : String, enum : ['applied', 'reviewed', 'rejected'], default : 'applied'},
    resume : {type : String, required : true}
});

module.exports = mongoose.model('Application', applicationSchema);