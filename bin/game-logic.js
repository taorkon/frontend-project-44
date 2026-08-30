import readlineSync from 'readline-sync'
import {sayHi} from "brain-games.js"
sayHi()
while (iterations > 0) {

    const [question, correctAnswer] = getEvenQuestion()
    console.log(`Question: ${question}`)
    const userAnswer = readlineSync.question('Your answer: ')

    if (userAnswer === correctAnswer) {
        console.log('Correct!')
        iterations -= 1
    } else {
        console.log(`'${userAnswer}' is wrong answer ;(. Correct answer was '${correctAnswer}'.
      Let's try again, Bill!`)
    }
}