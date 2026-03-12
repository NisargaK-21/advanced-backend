import mongoose from "mongoose";

const studentSchema = new mongoose.Schema({
    name:{
        type: String,
        required:[true,"Name is required"],
        trim:true,
        minlength:[3,"Name must be at least 3 characters"]
    },
    age:{
        type: Number,
        required:[true,"Age is required"],
        min:[18,"Age must be at least 18 years old"]
    },
    email:{
        type: String,
        required:[true,"Email is required"],
        unique:true,
        trim:true,
        lowercase:true,
        match:[/^\S+@\S+\.\S+$/,"Please provide a valid email address"]
    },
    password:{
        type: String,
        required:[true,"Password is required"],
        minlength:[6,"Password must be at least 6 characters"]
    },
    gender:{
        type: String,
        enum:["male","female","other"],
        required:true
    },
    course:{
        type: String,
        required:true
    },
    isActive:{
        type: Boolean,
        required:true
    }
    },
    {
        timestamps:true
    }
);

export const Student=mongoose.model("Student",studentSchema);



