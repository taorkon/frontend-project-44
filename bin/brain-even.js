#!/usr/bin/env node
//import readlineSync from 'readline-sync'
//import {sayHi} from "brain-games.js"
import { getRandomNumber } from './get-random-number';

/*
const getRandomNumber = (min, max) => {
    const minCeiled = Math.ceil(min);
    const maxFloored = Math.floor(max);
    return Math.floor(Math.random() * (maxFloored - minCeiled) + minCeiled);
  };*/

const isEven = (num) => {
    if (num % 2 === 0) return true;
    return false;
  }; 

const getEvenQnA = () => {
    const question = getRandomNumber(1, 100);
    const correctAnswer = isEven(question) ? 'yes' : 'no';
  
    return [question, correctAnswer];
  };

//let iterations = 3

const printEvenTask = () => {
  console.log('Answer "yes" if the number is even, otherwise answer "no".')
}


//sayHi()
//printEvenTask()
/*
while (iterations > 0) {

const [question, correctAnswer]  = getEvenQnA()
console.log(`Question: ${question}`)
const userAnswer = readlineSync.question('Your answer: ')

if (userAnswer === correctAnswer){
  console.log('Correct!')
  iterations -= 1
}else{
  console.log(`'${userAnswer}' is wrong answer ;(. Correct answer was '${correctAnswer}'.
  Let's try again, Bill!`)
}
}*/

export{getEvenQnA, printEvenTask}
