const passwordInput = document.getElementById('password');
const generateBtn = document.getElementById('generate');
const lengthInput = document.getElementById('length');
const copyIcon = document.getElementById('copy');

 

generateBtn.addEventListener('click', () =>{
    const length = parseInt(lengthInput.value);
    const charset = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+~`|}{[]:;?><,./-=';
    let password = '';
    for(let i = 0; i<length; i++){
        const randomIndex = Math.floor(Math.random() * charset.length);
        password +=charset[randomIndex];
    }
    passwordInput.value = password;
});



copyIcon.addEventListener('click', () =>{
    passwordInput.select();
    document.execCommand('copy');

})



