const express = require("express");
const supabaseClient = require('@supabase/supabase-js');

const morgan = require("morgan");
const bodyParser = require("body-parser");

const app = express();

const cors = require("cors");

require('dotenv').config();

const corsOptions = {
    origin: '*',
    credentials: true,
    optionSuccessStatus: 200,
}

app.use(cors(corsOptions));
app.use(morgan("combined"));

app.use(bodyParser.urlencoded({extends: true}));
app.use(bodyParser.json());

const supabase = supabaseClient.createClient(
    process.env.SUPABASE_URL,
    process.env.SUPABASE_KEY
);

module.exports = supabase;