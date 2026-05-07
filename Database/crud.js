// mongodb crud operations

// insert one record
db["1234321"].insertOne({
    name: "Monika",
    age: 20,
    department: "AI&DS",
    cgpa: 8.7
})

// insert multiple records
db["1234321"].insertMany([
    {
        name: "Rahul",
        age: 22,
        department: "CSE",
        cgpa: 8.1
    },
    {
        name: "Priya",
        age: 20,
        department: "ECE",
        cgpa: 9.0
    },
    {
        name: "Arun",
        age: 23,
        department: "IT",
        cgpa: 7.9
    }
])

// display all records
db["1234321"].find()

// display records in proper format
db["1234321"].find().pretty()

// display single record
db["1234321"].findOne({ name: "Monika" })

// display cse students
db["1234321"].find({ department: "CSE" })

// display students with cgpa above 8
db["1234321"].find({
    cgpa: { $gt: 8 }
})

// update single record
db["1234321"].updateOne(
    { name: "Rahul" },
    {
        $set: {
            cgpa: 8.5
        }
    }
)

// update multiple records
db["1234321"].updateMany(
    { department: "IT" },
    {
        $set: {
            department: "Information Technology"
        }
    }
)

// increase age by 1
db["1234321"].updateOne(
    { name: "Monika" },
    {
        $inc: {
            age: 1
        }
    }
)

// delete one record
db["1234321"].deleteOne({
    name: "Arun"
})

// delete multiple records
db["1234321"].deleteMany({
    department: "ECE"
})

