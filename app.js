const express = require("express");
const https = require('https');
const cors = require('cors');
const bodyParser = require("body-parser");

const app = express();
require("dotenv").config();

app.use(express.json());
app.use(cors({ origin: 'http://localhost:5173' }));
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*'); // allow all domains
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  next();
});

app.post('/', (req, res) => {
  const { email, amount } = req.body;

  // Validate request body
  if (!email || !amount) {
    return res.status(400).json({ error: 'Email and amount are required' });
  }

  const params = JSON.stringify({
    email: email,
    amount: amount
  });

  const options = {
    hostname: 'api.paystack.co',
    port: 443,
    path: '/transaction/initialize',
    method: 'POST',
    headers: {
      Authorization: `Bearer ${process.env.SECRET_KEY}`, // Replace with your actual secret key
      'Content-Type': 'application/json'
    }
  };

  const paystackReq = https.request(options, (paystackRes) => {
    let data = '';

    paystackRes.on('data', (chunk) => {
      data += chunk;
    });

    paystackRes.on('end', () => {
      try {
        const responseData = JSON.parse(data);
        console.log("responseData:", responseData);
        res.status(paystackRes.statusCode).json(responseData);
      } catch (error) {
        res.status(500).json({ error: 'Failed to parse response from Paystack' });
      }
    });
  });

  paystackReq.on('error', (error) => {
    console.error(error);
    res.status(500).json({ error: 'An error occurred while connecting to Paystack' });
  });

  paystackReq.write(params);
  paystackReq.end();
});

app.post('/verify', (req, res) => {
  const {reference} = req.body
  
  const options = {
    hostname: 'api.paystack.co',
    port: 443,
    path: `/transaction/verify/${reference}`,
    method: 'GET',
    headers: {
      Authorization: `Bearer ${process.env.SECRET_KEY}`, 
      // 'Content-Type': 'application/json'
    }
  };
  const paystackReq = https.request(options, (paystackRes) => {
    let data = '';

    paystackRes.on('data', (chunk) => {
      data += chunk;
      console.log(data);
      
    });

    paystackRes.on('end', () => {
      try {
        const responseData = JSON.parse(data);
        console.log("responseData:", responseData);
        res.status(paystackRes.statusCode).json(responseData);
      } catch (error) {
        res.status(500).json({ error: 'Failed to parse response from Paystack' });
      }
    });
  });
  paystackReq.on('error', (error) => {
    console.error(error);
    res.status(500).json({ error: 'An error occurred while connecting to Paystack' });
  });

  paystackReq.end();
})
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

// //const { log } = require('console')
// const https = require('https')
// const params = JSON.stringify({
//   "email": "customer@email.com",
//   "amount": "500000"
// })

// const options = {
//   hostname: 'api.paystack.co',
//   port: 443,
//   path: '/transaction/initialize',
//   method: 'POST',
//   headers: {
//     Authorization: `Bearer ${process.env.SECRET_KEY}`,
//     'Content-Type': 'application/json'
//   }
// }

// const req = https.request(options, res => {
//   let data = ''

//   res.on('data', (chunk) => {
//     data += chunk
//   });

//   res.on('end', () => {
//     console.log(JSON.parse(data))
//   })
// }).on('error', error => {
//   console.error(error)
// })

// req.write(params)
// req.end()
