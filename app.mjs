// app.mjs
import OpenAI from "openai";
import { sample001 } from "./samples/sample001.js";
import { sample002 } from "./samples/sample002.js";
import { sample003 } from "./samples/sample003.js";
import { sample004 } from "./samples/sample004.js";

const functions = [
  sample001,
  sample002,
  sample003,
  sample004,
]

const currentFunctionName = 'sample004';

const client = new OpenAI({
  apiKey: process.env['OPENAI_API_KEY'],
});

functions.forEach(f => {
  if (f.name === currentFunctionName) {
    f(client);
  }
})
