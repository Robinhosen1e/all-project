const express = require('express');
const dotenv = require('dotenv');

const cors = require('cors');
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
dotenv.config();

const uri = process.env.MONGODB_URI;


const app = express();
const port = process.env.PORT;
app.use(cors());
app.use(express.json());
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});


const verifyToken = (req, res, next) => {
  const authHeader = req?.headers.authorization
  const token =  authHeader.split(" ")(1)

  console.log(token);

  next();}


async function run() {
  try {
    await client.connect();


    const db = client.db('wanderlust');
    const destinationsCollection = db.collection('destinations');

    app.get('/destinations', async (req, res) => { 
      const cursor = await destinationsCollection.find().toArray();
      res.json(cursor);
    });

    app.patch('/destinations/:id', async (req, res) => {
      const {id} = req.params;
      const updatedData = req.body;
      const result = await destinationsCollection.updateOne({_id: new ObjectId(id)}, {$set: updatedData});
      res.json(result);
    });

    app.get('/destinations/:id', verifyToken
    
  , async (req, res) => {
      const {id} =req.params;
      const destination = await destinationsCollection.findOne({_id: new ObjectId(id)});
      res.json(destination);
    });


    app.post('/destinations', async (req, res) => {
      const destination = req.body;
      console.log(destination);
      const result = await destinationsCollection.insertOne(destination);
      res.json(result);
    });









    // Send a ping to confirm a successful connection
    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {
    // Ensures that the client will close when you finish/error
    // await client.close();
  }
}
run().catch(console.dir);


app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
})