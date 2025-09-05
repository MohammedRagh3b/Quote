
var arrayOfQuotes = [
    {author: '--Jim Rohn', quote: '"Beware of what you become in pursuit of what you want."'},
    {author: '-- Oscar Wilde', quote: '“Be yourself; everyone else is already taken.”'},
    {author: '-- Albert Einstein', quote: '“Two things are infinite: the universe and human stupidity; and I\'m not sure about the universe.”.'},
    {author: '--Marcus Tullius Cicero', quote: '“A room without books is like a body without a soul.”'},
    {author: '-- Dr. Seuss', quote: '“You know you\'re in love when you can\'t fall asleep because reality is finally better than your dreams.”'},
    {author: '-- Mark Twain', quote: '“If you tell the truth, you don\'t have to remember anything.”'}
];

 var lastIndex = -1;

function createQuote(){
    var random;
    do {
        random = Math.floor(Math.random() * arrayOfQuotes.length);
    } while (random === lastIndex); 
    lastIndex = random; 
    document.getElementById('quoteOutput').innerHTML = arrayOfQuotes[random].quote;
    document.getElementById('authorOutput').innerHTML = arrayOfQuotes[random].author;
}
