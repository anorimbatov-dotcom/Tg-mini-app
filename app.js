const userGreeting = document.getElementById('user-greeting');
const mainButton = document.getElementById('main-button');

if (tg.initDataUnsafe &amp;&amp; tg.initDataUnsafe.user) {
    userGreeting.textContent `Salom, ${tg.initDataUnsafe.user.first_name}!`;
}

mainButton.addEventListener('click', () =&gt; {
    tg.MainButton.text = "Bosildi!";
    tg.MainButton.show();
    tg.sendData(JSON.stringify({ message: "Tugma bosildi!" }));
});
