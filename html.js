const express = require('express');
const bodyParser = require('body-parser');
var app = express();
app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static('public'));

const mongoose = require('mongoose');

const trySchema = new mongoose.Schema({
  name: String,
});
const item = mongoose.model('item', trySchema);

mongoose.connect('mongodb://localhost:27017/todo')
  .then(async () => {
    console.log('Connected to MongoDB');
    // Initialize default items if collection is empty
    try {
      const foundItems = await item.find({});
      if (foundItems.length === 0) {
        const todo = new item({ name: 'Welcome to your todo list' });
        const todo2 = new item({ name: 'study dsa' });
        const todo3 = new item({ name: 'complete mernstack' });
        await todo.save();
        await todo2.save();
        await todo3.save();
      }
    } catch (err) {
      console.log(err);
    }

    app.post("/",function(req,res){
      const itemName =req.body.newItem;
      const todo4 = new item({
        name: itemName
      });
      todo4.save();
      res.redirect("/");
    });
    app.listen(3001, function() {
      console.log('Server is running on port 3001');
    });
  })
  .catch(err => console.error('MongoDB connection error:', err));

app.get('/', async function(req, res) {
    try {
        const foundItems = await item.find({});
        res.render("list", { newListItems: foundItems.map(item => item.name) });
    } catch (err) {
        console.log(err);
        res.status(500).send('Error retrieving items');
    }
});

app.post('/', async function(req, res) {
    try {
        const newItem = req.body.newItem;
        // Check if item already exists
        const existingItem = await item.findOne({ name: newItem });
        if (!existingItem) {
            const newTodo = new item({
                name: newItem
            });
            await newTodo.save();
        }
        res.redirect('/');
    } catch (err) {
        console.log(err);
        res.status(500).send('Error saving item');
    }
});

app.post('/delete', async function(req, res) {
    try {
        const itemName = req.body.itemName;
        await item.deleteOne({ name: itemName });
        console.log('POST request received for deletion:', req.body);
        res.json({ message: 'Item deleted successfully' });
    } catch (err) {
        console.log(err);
        res.status(500).json({ error: 'Error deleting item' });
    }
});
