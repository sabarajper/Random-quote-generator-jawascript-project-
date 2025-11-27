let quotes = ['“You have to believe in yourself when no one else does.” —Serena Williams','“When you have a dream, you’ve got to grab it and never let go.” —Carol Burnett','“Spread love everywhere you go. Let no one ever come without leaving happier.” —Mother Teresa','“Be yourself; everyone else is already taken.” —Oscar Wilde','“The biggest adventure you can take is to live the life of your dreams.” —Oprah Winfrey','“The only thing we have to fear is fear itself.” —Franklin D. Roosevelt','“Some people want it to happen, some wish it would happen, others make it happen.” —Michael Jordan','“It does not matter how slowly you go, as long as you do not stop.” —Confucius','“Find out who you are and do it on purpose.” —Dolly Parton','“For me, becoming isn’t about arriving somewhere or achieving a certain aim. I see it instead as forward motion, a means of evolving, a way to reach continuously toward a better self. The journey doesn’t end.” —Michelle Obama'];
document.body.classList.toggle("dark");


let quotepara = document.getElementById('quotes'); // DOM =document object mudule
let btn = document.getElementById('generate');
btn.onclick = ()=>{
    let randomQuotes = Math.floor(Math.random() * quotes.length) ;
    quotepara.textContent = quotes[randomQuotes];

}