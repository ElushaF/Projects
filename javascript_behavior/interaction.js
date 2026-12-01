let chorus = document.querySelector('#chorus');
let flanger = document.querySelector('#flanger');
let microdelay = document.querySelector('#microdelay');

function bigChorus() {
    if (chorus.style.fontSize == '30px') {
        chorus.style.fontSize = '';
        chorus.querySelector('h2').textContent = 'Chorus';
    } 
    else {
        chorus.style.fontSize = '30px';
        chorus.querySelector('h2').textContent = 'Chorus (Zoomed)';
    }
}

function bigFlanger() {
    if (flanger.style.fontSize == '30px') {
        flanger.style.fontSize = '';
        flanger.querySelector('h2').textContent = 'Flanger';
    } 
    else {
        flanger.style.fontSize = '30px';
        flanger.querySelector('h2').textContent = 'Flanger (Zoomed)';
    }
}

function bigMicrodelay() {
    if (microdelay.style.fontSize == '30px') {
        microdelay.style.fontSize = '';
        microdelay.querySelector('h2').textContent = 'Microdelay';
    } 
    else {
        microdelay.style.fontSize = '30px';
        microdelay.querySelector('h2').textContent = 'Microdelay (Zoomed)';
    }
}

chorus.addEventListener('click', bigChorus);
flanger.addEventListener('click', bigFlanger);
microdelay.addEventListener('click', bigMicrodelay);