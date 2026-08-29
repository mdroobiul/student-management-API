const { app, connectToDatabase }  = require("./app");

const PORT = process.env.PORT

app.listen(PORT, async ()=>{
    await connectToDatabase();
    console.log(`Server is running on port ${PORT}`);
});