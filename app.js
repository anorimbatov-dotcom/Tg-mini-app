const tg = window.Telegram?.WebApp; const userGreeting = document.getElementById('user-greeting'); const mainButton = document.getElementById('main-button');

if (tg) { tg.ready(); tg.expand(); }. { console.warn('Telegram WebApp is not available.'); if (userGreeting) { userGreeting.textContent = 'Salom, mehmon!'; } return; }
if (userGreeting) { userGreeting.textContent = 'Salom, mehmon!'; }

const firstName = tg.initDataUnsafe?.user?.first_name; if (userGreeting) { userGreeting.textContent = firstName ? `Salom, ${firstName}!` : 'Salom, mehmon!'; }

const handleAction = () => { try { tg.MainButton.setText('Bosildi!'); tg.MainButton.show(); tg.sendData(JSON.stringify({ message: 'Tugma bosildi!' })); } catch (error) { console.error('Failed to handle button action:', error); } };

if (mainButton) { mainButton.addEventListener('click', handleAction); }

tg.MainButton.onClick(handleAction);
