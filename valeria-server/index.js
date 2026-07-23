const dns = require('node:dns');
dns.setServers(['1.1.1.1', '1.0.0.1']); 

const express = require('express');
const cors = require("cors");
const { MongoClient, ServerApiVersion, ObjectId } = require("mongodb");
const { createRemoteJWKSet, jwtVerify } = require('jose-cjs');

const app = express()
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
require('dotenv').config()

app.get('/', (req, res) => {
  res.send('Welcome to VALERIA!')
});

const uri = process.env.MONGODB_URI;

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

// JWKS
const JWKS = createRemoteJWKSet(new URL(`${process.env.CLIENT_URL}/api/auth/jwks`));

const verifyToken = async(req,res,next) =>{
  // console.log("verifyToken called");
  const authHeader = req.headers.authorization;
  
  if(!authHeader || !authHeader.startsWith('Bearer')){
    return res.status(401).json({message : "Unauthorize"});
  }

  const token = authHeader.split(" ")[1];
  
  if(!token){
    return res.status(401).json({message : "Unauthorize"});
  }

  try{
    const {payload} = await jwtVerify(token, JWKS);
    // console.log(payload);
    req.user = payload;
    
    next();
  }catch(error){
    return res.status(401).json({message : "Unauthorize"});
  }
}
// Seller verify

const sellerVerify = async(req, res, next) => {
  const user = req.user;
  
  if(user.role !== "seller"){
    return res.status(403).json({message : "Forbidden"});
  }

  next();
};
// User verify
const userVerify = async(req,res,next) => {
  const user = req.user;
  if(user.role !== "buyer"){
    return res.status(403).send({message : "Forbidden access"})
  }

  next();
}
// Admin verify
const adminVerify = async(req,res,next) => {
  const user = req.user;
  if(user.role !== "admin"){
    return res.status(403).send({message : "Forbidden access"})
  }

  next();
}

async function run() {
  try {
    // await client.connect();

    const db = client.db("valeria");
    const userCollection = db.collection("user");
    const productCollection = db.collection("products");
    // const bookingCollection = db.collection("bookings");

    console.log("Connected to MongoDB");

    // get users 
    app.get('/users',async(req,res) => {
      const cursor = userCollection.find();
      const result = await cursor.toArray();

      res.json(result)
    });
    // get product 
    app.get('/product',async(req,res) => {
      const cursor = productCollection.find();
      const result = await cursor.toArray();

      res.json(result)
    });

    // fraud user 
    app.patch("/admin/users/fraud/:id", async (req, res) => {
        const { id } = req.params;
        const result = await userCollection.updateOne(
          { _id: new ObjectId(id) },  
          {
            $set: {
              isFraud: true
            }
          }
        );

        // Hide all seller products
        await productCollection.updateMany(
          { userId: id },
          {
            $set: {
              hidden: true
            }
          }
        );

        res.json(result);
      }
    );

    // Seller functionality

    // Seller product add
    app.post('/seller/product',verifyToken, sellerVerify, async(req,res) => {
    //   const seller = await userCollection.findOne({
    //     id: req.user.id,
    //   });

    //   if (seller?.isFraud) {
    //     return res.status(403).json({
    //       message: "Fraud Seller cannot add Products",
    //     });
    //   }
      
      const data = req.body;
      const result = await productCollection.insertOne({
        ...data,
        status: "pending",  
        sellerId: req.user.id,
        sellerName: req.user.name,
        sellerEmail: req.user.email,
        createdAt: new Date(),
      });
      // console.log(data, 'post');
      // console.log(result, "Post result");

      res.json(result);
    })

    // Seller product get by user id 
    app.get('/seller/my/products',verifyToken, sellerVerify, async(req, res) => {
      const sellerId = req.user.id;

      const result = await productCollection.find({ sellerId }).toArray();

      res.json(result);
    })

    // Patch product 
    app.patch('/seller/my/product/:id',verifyToken, sellerVerify, async(req, res) => {
      const {id} = req.params;
      const updateData = req.body;
       // 1. get product 
      const product = await productCollection.findOne({
        _id: new ObjectId(id),
        sellerId: req.user.id
      });

      //  2. rejected 
      if (product?.status === "rejected") {
        return res.status(403).json({
          message: "Rejected product cannot be updated"
        });
      }
      console.log(req.body);
      console.log(req.user);

      // console.log(updateData);
      // 3.update 
      const result = await productCollection.updateOne(
        {
          _id : new ObjectId(id),
          sellerId: req.user.id 
        },
        {$set : updateData}
      )
      console.log(result);

      res.json(result)
    })

    // product delete 
    app.delete('/seller/my/product/:id',verifyToken, sellerVerify, async(req,res) =>{
      const {id} = req.params;
      const result = await productCollection.deleteOne({
        _id : new ObjectId(id),
        sellerId: req.user.id
      })

      res.json(result);
    })

    console.log("Pinged your deployment. You successfully connected to MongoDB!");

  } finally {
    // await client.close();
  }
}

run().catch(console.dir);

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})