require("dotenv").config();
const express = require("express");
const app = express();
const PORT = process.env.PORT || 4000;
app.use(express.json());

const logger = (req, res, next)=> {
    console.log(
        `[${new Date().toISOString()}] ${req.method} ${req.url}`
    );
    next();
}
app.use(logger);

let courses = [
    { id: 1, title: "Frontend Development", instructor: "Aysel Məmmədova", price: 350, isActive: true },
    { id: 2, title: "Backend Node.js", instructor: "Murad Əliyev", price: 400, isActive: true },
    { id: 3, title: "UI/UX Design", instructor: "Leyla Həsənova", price: 300, isActive: false },
];

app.get("/api/courses", (req, res)=>{
    const {active} = req.query;
    if (active==="true") {
        return res.status(200).json(
            courses.filter(course=>course.isActive===true)
        )
    }
    if (active==="false") {
        return res.status(200).json(
            courses.filter(course=>course.isActive===false)
        )
    }
    res.status(200).json(courses);
})

app.get("/api/courses/:id", (req, res)=>{
    const id = Number(req.params.id);
    const course = courses.find(course=>course.id===id);
    if (!course) {
        return res.status(404).json({
            message: "Kurs tapilmadi"
        })
    }
    res.status(200).json(course);
})

app.post("/api/courses", (req, res)=>{
    const {title, instructor, price, isActive} = req.body;
    if (!title || price===undefined || price===null || price<=0) {
        return res.status(400).json({
            message: "Title ve price duzgun deyil"
        })
    }
    const newCourse = {
        id: courses.length > 0 ? Math.max(...courses.map(course=>course.id))+1 : 1,
        title,
        instructor,
        price,
        isActive: isActive ?? true 
    }
    courses.push(newCourse);
    res.status(201).json(newCourse)
})

app.delete("/api/courses/:id", (req, res)=>{
    const id = Number(req.params.id);
    const courseIndex = courses.findIndex(course=>course.id===id);
    if (courseIndex === -1) {
        return res.status(404).json({
            message: "Kurs tapilmadi"
        })
    }
    courses.splice(courseIndex, 1);
    res.status(200).json({
        message: "Kurs silindi"
    })
})

app.patch("/api/courses/:id", (req, res)=>{
    const id = Number(req.params.id);
    const course = courses.find(course=>course.id===id);
    if (!course) {
        return res.status(404).json({
            message: "Kurs tapilmadi"
        })
    }
    const {title, instructor, price, isActive} = req.body;
    if (price !==undefined && (typeof price !== "number" || price<=0)) {
        return res.status(400).json({
            message: "Price 0-dan boyuk number olamlidir"
        })
    }
    if (title !== undefined) course.title = title;
    if (instructor !== undefined) course.instructor = instructor;
    if (price !== undefined) course.price = price;
    if (isActive !== undefined) course.isActive = isActive;

    res.status(200).json(course);
})

app.listen(PORT, ()=> {
    console.log(`Server is running on port ${PORT}`); 
})