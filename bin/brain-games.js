#!/usr/bin/env node
import { printName } from "../src/cli.js";

const sayHi = () => {
    console.log("Welcome to the Brain Games!")
    printName();
}

export default {sayHi};

