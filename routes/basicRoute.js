const express = require('express');
const router = express.Router();
router.use(express.json())
router.use(express.urlencoded({ extended: true }));
var data = [{ id: 1, name: "Vishnu", designation: 'Developer', Location: 'Kasargod', salary: 85000 },
{ id: 2, name: "Aashik", designation: 'Business Associate', Location: 'Malapuram', salary: 90000 },
{ id: 3, name: "Niranjan", designation: 'UX Designer', Location: 'Kottayam', salary: 86000 },
{ id: 4, name: "Abhijith", designation: 'Team Leader', Location: 'Kollam', salary: 74000 }];
function studentroutes(nav) {
    router.get('/', (req, res) => {
        res.render("index", {
            title: "Register your employee",
            data,
            nav
        })
    })

    router.get('/form', (req, res) => {
        res.render("addstud", {
            title: "form",
            nav
        })
    })
    router.post('/add', (req, res) => {
        data.push(req.body);
        res.redirect('/basic');
    })
    router.put('/update/:id', (req, res) => {
        const id = parseInt(req.params.id);
        const index = data.findIndex(emp => emp.id === id);
        if (index !== -1) {
            data[index] = { ...req.body, id };
        }
        res.redirect('/basic');
    });
    router.get('/edit/:id', (req, res) => {
        const id = parseInt(req.params.id);
        const employee = data.find(emp => emp.id === id);
        res.render('edit', {
            title: "Edit employee",
            data: employee,
            id,
            nav
        });
    });
    router.get('/edit/:id', (req, res) => {
        const id = req.params.id;
        res.render('edit',
            {
                title: "Edit employee",
                data: data[id], id, nav
            })
    })
    router.put('/update/:id', (req, res) => {
        const id = req.params.id;
        data[id] = req.body;
        res.redirect('/basic');
    })

    router.delete('/delete/:id', (req, res) => {
        const id = parseInt(req.params.id);
        const index = data.findIndex(item => item.id === id);

        if (index !== -1) {
            data.splice(index, 1);
            console.log(`Deleted record with ID: ${id}`);
        } else {
            console.log(`Record with ID ${id} not found`);
        }
        res.redirect('/basic');
    })
    return router;

}
module.exports = studentroutes
