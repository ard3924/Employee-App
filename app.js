const express = require('express')
const app = express()
const port = 4200
app.set('view engine', 'ejs')
const path = require('path');
app.set('views', path.join(__dirname, 'views'))
app.use(express.static("public"))
const methodOverride = require('method-override');
app.use(methodOverride('_method'));
const navbar = [{ link: '/basic', name: 'Home' },
{ link: '/basic/form', name: 'Add Details' },
]
const basicroutes=require('./routes/basicRoute');
const nav = [
    { link: '/basic', name: 'HOME' },
    { link: '/basic/form', name: 'Add Student' }
];
app.use('/basic', basicroutes(nav));


// app.get('/', (req, res) => {
//     res.send('Server is working!');
// });
app.listen(port, () => {
    console.log(`server is running on port ${port}`)
})
