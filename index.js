// Variables
let btn     =   document.querySelector('#new-quote');
let quote   =   document.querySelector('.quote');
let author  =   document.querySelector('.person');

const quotes = [
                {
                quote: `“Two things are infinite: the universe and human stupidity; and I'm not sure about the universe.”`,
                author: `Albert Einstein`
                },
                {
                quote: `“A room without books is like a body without a soul.”`,
                author: `Marcus Tullius Cicero`
                },
                {
                quote: `“You know you're in love when you can't fall asleep because reality is finally better than your dreams.”`,
                author: `Dr. Seuss`
                },
                {
                quote: `“You only live once, but if you do it right, once is enough.”`,
                author: `Mae West`
                },
                {
                quote: `“In three words I can sum up everything I've learned about life: it goes on.”`,
                author: `Robert Frost`
                },
                {
                quote: `“If you tell the truth, you don't have to remember anything.”`,
                author: `Mark Twain`
                },
                {
                quote: `“I've learned that people will forget what you said, people will forget what you did, but people will never forget how you made them feel.”`,
                author: `Maya Angelou`
                }];

// Random quote function
btn.addEventListener('click', () => {
    let random = Math.floor(Math.random() * quotes.length);

    quote.innerText = quotes[random].quote;
    author.innerText = quotes[random].author;
}) ;