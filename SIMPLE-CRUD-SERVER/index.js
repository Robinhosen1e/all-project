const express = require('express');
const app = express();
const cors = require('cors');
const { MongoClient, ServerApiVersion } = require('mongodb');
const port = process.env.PORT || 5000 ;


app.use(cors());
app.use(express.json());


const uri = "mongodb://Simple_hagfwa:TG5SEwf04e3UZLPP@ac-sjvtzhm-shard-00-00.edboj9d.mongodb.net:27017,ac-sjvtzhm-shard-00-01.edboj9d.mongodb.net:27017,ac-sjvtzhm-shard-00-02.edboj9d.mongodb.net:27017/?ssl=true&replicaSet=atlas-kdft6l-shard-0&authSource=admin&appName=Cluster31";

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function run() {
  try {
    // Connect the client to the server	(optional starting in v4.7)
    await client.connect();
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
  res.send('Simple Crud server is serving')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
